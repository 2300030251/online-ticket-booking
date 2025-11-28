import React, { useState, useEffect } from 'react';
import { Event } from '../../types';
import { Plus, Edit, Trash2, Search, Filter, Calendar, MapPin, DollarSign, Users, TrendingUp, Eye, X, Star } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface EventManagementProps {
  events: Event[];
  onEventUpdate: (event: Event) => void;
  onEventDelete: (eventId: string) => void;
  onEventCreate: (event: Omit<Event, 'id'>) => void;
  loading?: boolean;
}

const EventManagement: React.FC<EventManagementProps> = ({
  events,
  onEventUpdate,
  onEventDelete,
  onEventCreate,
  loading = false
}) => {
  const { token } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'movies' as 'movies' | 'concerts' | 'sports',
    date: '',
    time: '',
    venue: '',
    poster: '',
    price: { regular: 0, vip: 0, premium: 0 },
    totalSeats: 0,
    availableSeats: 0,
    rating: 0,
    trending: false,
    featured: false,
    tags: '',
    status: 'upcoming' as 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
  });

  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const darkModePreference = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(darkModePreference);
  }, []);

  const categories = ['all', 'movies', 'concerts', 'sports'];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.venue.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || event.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Convert date and time to ISO format for backend
    const startDateTime = new Date(`${formData.date}T${formData.time}:00`).toISOString();
    const endDateTime = new Date(new Date(`${formData.date}T${formData.time}:00`).getTime() + 2 * 60 * 60 * 1000).toISOString();
    
    const eventData = {
      title: formData.title,
      description: formData.description,
      category: formData.category,
      venue: formData.venue,
      startTime: startDateTime,
      endTime: endDateTime,
      trending: formData.trending,
      featured: formData.featured || false,
      poster: formData.poster,
      regularPrice: formData.price.regular,
      vipPrice: formData.price.vip,
      premiumPrice: formData.price.premium,
      totalSeats: formData.totalSeats,
      availableSeats: formData.availableSeats,
      rating: formData.rating,
      tags: formData.tags,
      status: formData.status,
      time: formData.time
    };

    const normalized: Omit<Event, 'id'> = {
      title: formData.title,
      description: formData.description,
      category: formData.category,
      date: formData.date,
      time: formData.time,
      venue: formData.venue,
      poster: formData.poster,
      price: formData.price,
      totalSeats: formData.totalSeats,
      availableSeats: formData.availableSeats,
      rating: formData.rating,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      status: formData.status,
      trending: formData.trending,
      featured: formData.featured || false
    };

    try {
      if (editingEvent) {
        // For updates, send to backend API directly
        const response = await fetch(`http://localhost:1010/api/events/${editingEvent.id}`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(eventData)
        });
        
        if (response.ok) {
          onEventUpdate({ ...normalized, id: editingEvent.id });
        } else {
          console.error('Failed to update event');
        }
      } else {
        // For creation, send to backend API directly
        const response = await fetch('http://localhost:1010/api/events', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(eventData)
        });
        
        if (response.ok) {
          const createdEvent = await response.json();
          onEventCreate(normalized);
        } else {
          console.error('Failed to create event');
        }
      }
    } catch (error) {
      console.error('Error:', error);
    }

    resetForm();
  };

  const handleDelete = async (eventId: string) => {
    try {
      const response = await fetch(`http://localhost:1010/api/admin/events/${eventId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        onEventDelete(eventId);
      } else {
        console.error('Failed to delete event');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleToggleFeatured = async (eventId: string) => {
    try {
      const response = await fetch(`http://localhost:1010/api/events/${eventId}/feature`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const updatedEvent = await response.json();
        const currentEvent = events.find(e => e.id === eventId);
        if (currentEvent) {
          onEventUpdate({
            ...currentEvent,
            featured: updatedEvent.featured
          });
        }
      } else {
        console.error('Failed to toggle featured status');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleToggleTrending = async (eventId: string) => {
    try {
      const response = await fetch(`http://localhost:1010/api/events/${eventId}/trending`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const updatedEvent = await response.json();
        const currentEvent = events.find(e => e.id === eventId);
        if (currentEvent) {
          onEventUpdate({
            ...currentEvent,
            trending: updatedEvent.trending
          });
        }
      } else {
        console.error('Failed to toggle trending status');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'concerts' as 'movies' | 'concerts' | 'sports',
      date: '',
      time: '',
      venue: '',
      poster: '',
      price: { regular: 0, vip: 0, premium: 0 },
      totalSeats: 0,
      availableSeats: 0,
      rating: 0,
      trending: false,
      featured: false,
      tags: '',
      status: 'upcoming' as 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
    });
    setEditingEvent(null);
    setShowModal(false);
  };

  const handleEdit = (event: Event) => {
    const iso = event.date;
    const yyyyMmDd = iso ? new Date(iso).toISOString().slice(0, 10) : '';
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      category: event.category,
      date: yyyyMmDd,
      time: event.time,
      venue: event.venue,
      poster: event.poster,
      price: event.price,
      totalSeats: Number.isFinite(event.totalSeats as any) ? event.totalSeats : 0,
      availableSeats: Number.isFinite(event.availableSeats as any) ? event.availableSeats : 0,
      rating: Number.isFinite(event.rating as any) ? (event.rating as number) : 0,
      trending: event.trending || false,
      featured: event.featured || false,
      tags: event.tags.join(', '),
      status: event.status
    });
    setShowModal(true);
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      concert: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
      sports: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
      theater: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      movie: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      comedy: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      dance: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300',
      festival: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
  };

  const getStatusColor = (availableSeats: number, totalSeats: number) => {
    const percentage = (availableSeats / totalSeats) * 100;
    if (percentage > 50) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
    if (percentage > 20) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
    return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Event Management</h2>
          <p className="text-gray-600 dark:text-gray-400">Manage your events and track performance</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
        >
          <Plus className="h-5 w-5" />
          <span>Add Event</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
            }`}
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className={`pl-10 pr-8 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            }`}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((event) => (
          <div key={event.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            {/* Event Image */}
            <div className="relative h-48">
              <img
                src={event.poster}
                alt={event.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute top-4 right-4 flex gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(event.category)}`}>
                  {event.category}
                </span>
                {event.featured && (
                  <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    Featured
                  </span>
                )}
                {event.trending && (
                  <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    Trending
                  </span>
                )}
              </div>
            </div>

            {/* Event Details */}
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                {event.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                {event.description}
              </p>

              {/* Event Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <MapPin className="h-4 w-4" />
                  <span className="line-clamp-1">{event.venue}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <DollarSign className="h-4 w-4" />
                  <span>${event.price.regular}</span>
                </div>
              </div>

              {/* Availability */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600 dark:text-gray-400">Availability</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(event.availableSeats, event.totalSeats)}`}>
                    {event.availableSeats}/{event.totalSeats}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${((event.totalSeats - event.availableSeats) / event.totalSeats) * 100}%` }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <button
                  onClick={() => handleToggleFeatured(event.id)}
                  className={`flex items-center justify-center py-2 px-3 rounded-lg transition-colors duration-200 ${
                    event.featured 
                      ? 'bg-yellow-500 hover:bg-yellow-600 text-white' 
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-700 dark:bg-gray-600 dark:hover:bg-gray-500 dark:text-gray-300'
                  }`}
                  title={event.featured ? 'Remove from featured' : 'Mark as featured'}
                >
                  <Star className={`h-4 w-4 ${event.featured ? 'fill-yellow-300' : ''}`} />
                </button>
                <button
                  onClick={() => handleToggleTrending(event.id)}
                  className={`flex items-center justify-center py-2 px-3 rounded-lg transition-colors duration-200 ${
                    event.trending 
                      ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-700 dark:bg-gray-600 dark:hover:bg-gray-500 dark:text-gray-300'
                  }`}
                  title={event.trending ? 'Remove from trending' : 'Mark as trending'}
                >
                  <TrendingUp className={`h-4 w-4 ${event.trending ? 'fill-orange-300' : ''}`} />
                </button>
                <button
                  onClick={() => handleEdit(event)}
                  className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(event.id)}
                  className="flex items-center justify-center bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto`}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {editingEvent ? 'Edit Event' : 'Add New Event'}
                </h3>
                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Event Title
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      required
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as 'movies' | 'concerts' | 'sports' }))}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white' 
                          : 'bg-white border-gray-300 text-gray-900'
                      }`}
                    >
                      {categories.filter(cat => cat !== 'all').map(category => (
                        <option key={category} value={category}>
                          {category.charAt(0).toUpperCase() + category.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                      required
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white' 
                          : 'bg-white border-gray-300 text-gray-900'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Time
                    </label>
                    <input
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                      required
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white' 
                          : 'bg-white border-gray-300 text-gray-900'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Venue
                  </label>
                  <input
                    type="text"
                    value={formData.venue}
                    onChange={(e) => setFormData(prev => ({ ...prev, venue: e.target.value }))}
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Poster URL
                  </label>
                  <input
                    type="url"
                    value={formData.poster}
                    onChange={(e) => setFormData(prev => ({ ...prev, poster: e.target.value }))}
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Regular Price ($)
                    </label>
                    <input
                      type="number"
                      value={Number.isFinite(formData.price.regular) ? formData.price.regular : 0}
                      onChange={(e) => setFormData(prev => ({ ...prev, price: { ...prev.price, regular: e.target.value === '' ? 0 : parseFloat(e.target.value) } }))}
                      required
                      min="0"
                      step="0.01"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      VIP Price ($)
                    </label>
                    <input
                      type="number"
                      value={Number.isFinite(formData.price.vip) ? formData.price.vip : 0}
                      onChange={(e) => setFormData(prev => ({ ...prev, price: { ...prev.price, vip: e.target.value === '' ? 0 : parseFloat(e.target.value) } }))}
                      required
                      min="0"
                      step="0.01"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Premium Price ($)
                    </label>
                    <input
                      type="number"
                      value={Number.isFinite(formData.price.premium) ? formData.price.premium : 0}
                      onChange={(e) => setFormData(prev => ({ ...prev, price: { ...prev.price, premium: e.target.value === '' ? 0 : parseFloat(e.target.value) } }))}
                      required
                      min="0"
                      step="0.01"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Total Seats
                    </label>
                    <input
                      type="number"
                      value={Number.isFinite(formData.totalSeats) ? formData.totalSeats : 0}
                      onChange={(e) => setFormData(prev => ({ ...prev, totalSeats: e.target.value === '' ? 0 : parseInt(e.target.value) }))}
                      required
                      min="0"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Available Seats
                    </label>
                    <input
                      type="number"
                      value={Number.isFinite(formData.availableSeats) ? formData.availableSeats : 0}
                      onChange={(e) => setFormData(prev => ({ ...prev, availableSeats: e.target.value === '' ? 0 : parseInt(e.target.value) }))}
                      required
                      min="0"
                      max={formData.totalSeats}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Rating (0-5)
                    </label>
                    <input
                      type="number"
                      value={Number.isFinite(formData.rating) ? formData.rating : 0}
                      onChange={(e) => setFormData(prev => ({ ...prev, rating: e.target.value === '' ? 0 : parseFloat(e.target.value) }))}
                      min="0"
                      max="5"
                      step="0.1"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                    />
                  </div>

                  <div className="flex flex-col space-y-3">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.trending}
                        onChange={(e) => setFormData(prev => ({ ...prev, trending: e.target.checked }))}
                        className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                      />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Mark as Trending
                      </span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.featured}
                        onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                        className="rounded border-gray-300 text-yellow-600 focus:ring-yellow-500"
                      />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Mark as Featured
                      </span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                    placeholder="music, live, concert"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                  />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition-colors duration-200"
                  >
                    {editingEvent ? 'Update Event' : 'Create Event'}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-3 px-4 rounded-lg transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventManagement;