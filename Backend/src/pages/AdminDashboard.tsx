import React, { useState, useEffect } from 'react';
import { BarChart3, Users, Calendar, Settings, User as UserIcon, LogOut, TrendingUp, Eye, EyeOff, Building } from 'lucide-react';
import AnalyticsDashboard from '../components/admin/AnalyticsDashboard';
import EventManagement from '../components/admin/EventManagement';
import UserManagement from '../components/admin/UserManagement';
import HotelManagement from '../components/admin/HotelManagement';
import { Event, User as TypesUser } from '../types';
import { useAuth } from '../contexts/AuthContext';

// Define AdminUser interface that extends the User interface from types
interface AdminUser extends Omit<TypesUser, 'preferences'> {
  role: 'user' | 'admin';
  status: 'active' | 'inactive' | 'banned';
  joinDate: string;
  lastLogin: string;
  totalBookings: number;
  totalSpent: number;
  avatar: string;
  preferences: {
    notifications: boolean;
    darkMode: boolean;
    language: string;
  };
}

// Extended Event interface for admin dashboard
interface AdminEvent extends Event {
  image?: string;
  reviews?: number;
  trending?: boolean;
  capacity?: number;
}

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'events' | 'users' | 'hotels' | 'settings'>('analytics');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showStats, setShowStats] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { token } = useAuth();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [events, setEvents] = useState<AdminEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [eventsLoading, setEventsLoading] = useState(false);

  // Handlers to keep local events state in sync after CRUD operations
  const handleEventCreate = async (created: Omit<Event, 'id'>) => {
    if (!token) return;
    
    try {
      // Create event through API with validated ISO datetimes
      if (!created.date) {
        alert('Please select a date');
        return;
      }
      const start = new Date(`${created.date}T${created.time || '00:00'}`);
      if (isNaN(start.getTime())) {
        alert('Invalid date/time');
        return;
      }
      const end = new Date(start);
      end.setHours(end.getHours() + 2);
      const startIso = start.toISOString();
      const endIso = end.toISOString();
      // Basic poster URL validation: allow http(s) URLs and data: URIs; otherwise set to placeholder
      const safePoster = (() => {
        const p = (created.poster || '').trim();
        if (!p) return '/logo192.png';
        if (p.startsWith('http://') || p.startsWith('https://') || p.startsWith('data:image/')) return p;
        return '/logo192.png';
      })();
      const response = await fetch('http://localhost:8080/api/admin/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: created.title,
          description: created.description,
          category: mapCategoryToBackend(created.category),
          startTime: startIso,
          endTime: endIso,
          time: created.time,
          venue: created.venue,
          poster: safePoster,
          regularPrice: created.price?.regular,
          vipPrice: created.price?.vip,
          premiumPrice: created.price?.premium,
          totalSeats: created.totalSeats,
          availableSeats: created.availableSeats,
          rating: created.rating,
          tags: Array.isArray(created.tags) ? created.tags.join(',') : created.tags,
          status: created.status,
          trending: false
        })
      });
      
      if (response.ok || response.status === 201) {
        const newEvent = await response.json();
        // Map the returned event to AdminEvent type and add to state
        const adminEvent: AdminEvent = {
          id: String(newEvent.id),
          title: newEvent.title,
          description: newEvent.description,
          category: mapCategoryFromBackend(newEvent.category),
          date: newEvent.startTime || '',
          time: newEvent.time || '',
          venue: newEvent.venue || '',
          poster: newEvent.poster || '/placeholder-event.jpg',
          price: newEvent.price || { regular: 0, vip: 0, premium: 0 },
          availableSeats: newEvent.availableSeats || 0,
          totalSeats: newEvent.totalSeats || 0,
          rating: newEvent.rating,
          tags: newEvent.tags || [],
          status: newEvent.status || 'upcoming',
          // Admin-specific fields
          image: newEvent.poster || '/placeholder-event.jpg',
          reviews: 0,
          trending: false,
          capacity: newEvent.totalSeats || 0
        };
        setEvents(prev => [adminEvent, ...prev]);
      } else {
        const txt = await response.text().catch(() => '');
        alert(`Failed to create event: ${response.status} ${txt}`);
      }
    } catch (error) {
      console.error('Error creating event:', error);
    }
  };

  const handleEventUpdate = async (updated: Event) => {
    if (!token) return;
    
    try {
      // Update event through API
      if (!updated.date) {
        alert('Please select a date');
        return;
      }
      const start = new Date(`${updated.date}T${updated.time || '00:00'}`);
      if (isNaN(start.getTime())) {
        alert('Invalid date/time');
        return;
      }
      const end = new Date(start);
      end.setHours(end.getHours() + 2);
      const startIso = start.toISOString();
      const endIso = end.toISOString();
      const safePoster = (() => {
        const p = (updated.poster || '').trim();
        if (!p) return '/logo192.png';
        if (p.startsWith('http://') || p.startsWith('https://') || p.startsWith('data:image/')) return p;
        return '/logo192.png';
      })();
      const response = await fetch(`http://localhost:8080/api/admin/events/${updated.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: updated.title,
          description: updated.description,
          category: mapCategoryToBackend(updated.category),
          startTime: startIso,
          endTime: endIso,
          time: updated.time,
          venue: updated.venue,
          poster: safePoster,
          regularPrice: updated.price?.regular,
          vipPrice: updated.price?.vip,
          premiumPrice: updated.price?.premium,
          totalSeats: updated.totalSeats,
          availableSeats: updated.availableSeats,
          rating: updated.rating,
          tags: Array.isArray(updated.tags) ? updated.tags.join(',') : updated.tags,
          status: updated.status,
          trending: false
        })
      });
      
      if (response.ok) {
        const updatedEvent = await response.json();
        // Map the returned event to AdminEvent type and update state
        const adminEvent: AdminEvent = {
          id: String(updatedEvent.id),
          title: updatedEvent.title,
          description: updatedEvent.description,
          category: mapCategoryFromBackend(updatedEvent.category),
          date: updatedEvent.startTime || '',
          time: updatedEvent.time || '',
          venue: updatedEvent.venue || '',
          poster: updatedEvent.poster || '/placeholder-event.jpg',
          price: updatedEvent.price || { regular: 0, vip: 0, premium: 0 },
          availableSeats: updatedEvent.availableSeats || 0,
          totalSeats: updatedEvent.totalSeats || 0,
          rating: updatedEvent.rating,
          tags: updatedEvent.tags || [],
          status: updatedEvent.status || 'upcoming',
          // Admin-specific fields
          image: updatedEvent.poster || '/placeholder-event.jpg',
          reviews: updatedEvent.reviewCount || 0,
          trending: updatedEvent.trending || false,
          capacity: updatedEvent.totalSeats || 0
        };
        setEvents(prev => prev.map(e => (e.id === updated.id ? adminEvent : e)));
      } else {
        console.error('Failed to update event');
      }
    } catch (error) {
      console.error('Error updating event:', error);
    }
  };

  const handleEventDelete = async (eventId: string) => {
    if (!token) return;
    
    try {
      // Delete event through API
      const response = await fetch(`http://localhost:8080/api/admin/events/${eventId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        // Remove event from state after successful deletion
        setEvents(prev => prev.filter(e => e.id !== eventId));
      } else {
        console.error('Failed to delete event');
      }
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };

  // Fetch users data
  useEffect(() => {
    const fetchUsers = async () => {
      if (!token) return;
      
      try {
        setLoading(true);
        const response = await fetch('http://localhost:8080/api/admin/users', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setUsers(data);
        } else {
          console.error('Failed to fetch users');
        }
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUsers();
  }, [token]);

  const mapCategoryToBackend = (cat: string) => {
    const upper = String(cat || '').toUpperCase();
    if (upper === 'MOVIES' || upper === 'MOVIE') return 'Movies';
    if (upper === 'CONCERTS' || upper === 'CONCERT') return 'Concerts';
    if (upper === 'SPORTS' || upper === 'SPORT') return 'Sports';
    return 'Movies';
  };

  const mapCategoryFromBackend = (cat: string) => {
    const upper = String(cat || '').toUpperCase();
    if (upper === 'MOVIE') return 'movies';
    if (upper === 'CONCERT') return 'concerts';
    if (upper === 'SPORT') return 'sports';
    return 'movies';
  };

  // Fetch events data
  useEffect(() => {
    const fetchEvents = async () => {
      if (!token) return;
      
      try {
        setEventsLoading(true);
        const response = await fetch('http://localhost:8080/api/admin/events', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          // Map backend data to frontend AdminEvent type
          const mappedEvents: AdminEvent[] = data.map((event: any) => ({
            id: String(event.id),
            title: event.title,
            description: event.description,
            category: event.category || 'movies',
            date: event.startTime || '',
            time: event.time || '',
            venue: event.venue || '',
            poster: event.poster || '/placeholder-event.jpg',
            price: event.price || { regular: 0, vip: 0, premium: 0 },
            availableSeats: event.availableSeats || 0,
            totalSeats: event.totalSeats || 0,
            rating: event.rating,
            tags: event.tags || [],
            status: event.status || 'upcoming',
            // Admin-specific fields
            image: event.poster || '/placeholder-event.jpg',
            reviews: event.reviewCount || 0,
            trending: event.trending || false,
            capacity: event.totalSeats || 0
          }));
          setEvents(mappedEvents);
        } else {
          console.error('Failed to fetch events');
          // Show empty state when API fails
          setEvents([]);
        }
      } catch (error) {
        console.error('Error fetching events:', error);
        // Show empty state on error
        setEvents([]);
      } finally {
        setEventsLoading(false);
      }
    };
    
    fetchEvents();
  }, [token]);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    // In a real app, you would also update the theme in the context/store
  };

  // Toggle stats visibility
  const toggleStats = () => {
    setShowStats(!showStats);
  };

  // Handle logout
  const handleLogout = () => {
    // Implement logout functionality
    console.log('Logging out...');
  };

  return (
    <div className={`flex h-screen bg-gray-100 ${isDarkMode ? 'dark' : ''}`}>
      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-gray-800 shadow-md transform transition-transform duration-200 lg:static ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Admin Dashboard</h2>
        </div>
        <nav className="mt-4">
          <button
            onClick={() => { setActiveTab('analytics'); setSidebarOpen(false); }}
            className={`flex items-center w-full px-4 py-3 ${
              activeTab === 'analytics'
                ? 'bg-blue-50 text-blue-600 dark:bg-gray-700 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-300'
            }`}
          >
            <BarChart3 className="mr-3 h-5 w-5" />
            Analytics
          </button>
          <button
            onClick={() => { setActiveTab('events'); setSidebarOpen(false); }}
            className={`flex items-center w-full px-4 py-3 ${
              activeTab === 'events'
                ? 'bg-blue-50 text-blue-600 dark:bg-gray-700 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-300'
            }`}
          >
            <Calendar className="mr-3 h-5 w-5" />
            Events
          </button>
          <button
            onClick={() => { setActiveTab('users'); setSidebarOpen(false); }}
            className={`flex items-center w-full px-4 py-3 ${
              activeTab === 'users'
                ? 'bg-blue-50 text-blue-600 dark:bg-gray-700 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-300'
            }`}
          >
            <Users className="mr-3 h-5 w-5" />
            Users
          </button>
          <button
            onClick={() => { setActiveTab('hotels'); setSidebarOpen(false); }}
            className={`flex items-center w-full px-4 py-3 ${
              activeTab === 'hotels'
                ? 'bg-blue-50 text-blue-600 dark:bg-gray-700 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-300'
            }`}
          >
            <Building className="mr-3 h-5 w-5" />
            Hotels
          </button>
          <button
            onClick={() => { setActiveTab('settings'); setSidebarOpen(false); }}
            className={`flex items-center w-full px-4 py-3 ${
              activeTab === 'settings'
                ? 'bg-blue-50 text-blue-600 dark:bg-gray-700 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-300'
            }`}
          >
            <Settings className="mr-3 h-5 w-5" />
            Settings
          </button>
        </nav>
        <div className="absolute bottom-0 w-64 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={toggleDarkMode}
            className="flex items-center w-full px-4 py-3 text-gray-600 dark:text-gray-300"
          >
            {isDarkMode ? <Eye className="mr-3 h-5 w-5" /> : <EyeOff className="mr-3 h-5 w-5" />}
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-3 text-gray-600 dark:text-gray-300"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Logout
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white dark:bg-gray-800 shadow-sm">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
            <div className="flex items-center gap-3">
              <button
                aria-label="Open sidebar"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-white">
              {activeTab === 'analytics' && 'Analytics Dashboard'}
              {activeTab === 'events' && 'Event Management'}
              {activeTab === 'users' && 'User Management'}
              {activeTab === 'hotels' && 'Hotel Management'}
              {activeTab === 'settings' && 'Settings'}
              </h1>
            </div>
            <div className="flex items-center">
              {activeTab === 'analytics' && (
                <button
                  onClick={toggleStats}
                  className="hidden sm:flex items-center px-3 py-1 mr-4 text-sm bg-gray-100 dark:bg-gray-700 rounded-md"
                >
                  {showStats ? <TrendingUp className="mr-1 h-4 w-4" /> : <EyeOff className="mr-1 h-4 w-4" />}
                  {showStats ? 'Hide Stats' : 'Show Stats'}
                </button>
              )}
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                  <UserIcon className="h-5 w-5" />
                </div>
                <span className="ml-2 text-gray-700 dark:text-gray-300 hidden sm:inline">Admin</span>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6">
          {activeTab === 'analytics' && <AnalyticsDashboard events={events} users={users} />}
          {activeTab === 'events' && <EventManagement
            events={events}
            onEventUpdate={handleEventUpdate}
            onEventDelete={handleEventDelete}
            onEventCreate={handleEventCreate}
            loading={eventsLoading}
          />}
          {activeTab === 'users' && <UserManagement
            users={users}
            onUserUpdate={(user) => console.log('Update user:', user)}
            onUserDelete={(userId) => console.log('Delete user:', userId)}
            onUserStatusChange={(userId, status) => console.log('Change status:', userId, status)}
            loading={loading}
          />}
          {activeTab === 'hotels' && <HotelManagement />}
          {activeTab === 'settings' && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Settings</h2>
              <p className="text-gray-600 dark:text-gray-300">Admin settings will be implemented here.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;