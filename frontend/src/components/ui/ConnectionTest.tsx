import React, { useEffect, useState } from 'react';

const ConnectionTest: React.FC = () => {
  const [status, setStatus] = useState<'testing' | 'connected' | 'failed'>('testing');
  const [backendStatus, setBackendStatus] = useState<'testing' | 'connected' | 'failed'>('testing');

  useEffect(() => {
    const testConnection = async () => {
      try {
        // Test backend connection
        const response = await fetch('http://localhost:1010/api/auth/verify', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        if (response.status === 401) {
          // 401 is expected without token, means backend is running
          setBackendStatus('connected');
          setStatus('connected');
        } else if (response.ok) {
          setBackendStatus('connected');
          setStatus('connected');
        } else {
          setBackendStatus('failed');
          setStatus('failed');
        }
      } catch (error) {
        console.error('Connection test failed:', error);
        setBackendStatus('failed');
        setStatus('failed');
      }
    };

    testConnection();
  }, []);

  if (status === 'testing') {
    return (
      <div className="fixed bottom-4 right-4 bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-2 rounded-lg shadow-lg">
        Testing connection...
      </div>
    );
  }

  if (status === 'connected') {
    return (
      <div className="fixed bottom-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-lg shadow-lg">
        ✅ Backend connected (Port 1010)
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg shadow-lg">
      ❌ Backend connection failed
    </div>
  );
};

export default ConnectionTest;