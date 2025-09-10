import { create } from 'zustand';

const useAuthStore = create((set, get) => ({
  // Auth state
  isAuthenticated: false,
  user: null,
  role: null, // 'admin' or 'technician'

  // Hardcoded credentials
  credentials: {
    admin: { username: 'admin', password: 'admin123', role: 'admin' },
    tech1: { username: 'tech1', password: 'tech123', role: 'technician' },
  },

  // Technician accounts (stored in memory)
  technicians: [
    { id: 'tech1', username: 'tech1', email: 'tech1@dunwrights.com', password: 'tech123' }
  ],

  // Auth actions
  login: (username, password) => {
    const { credentials, technicians } = get();
    
    // Check hardcoded admin
    if (credentials.admin.username === username && credentials.admin.password === password) {
      set({
        isAuthenticated: true,
        user: { username, role: 'admin' },
        role: 'admin'
      });
      return { success: true, role: 'admin' };
    }

    // Check hardcoded tech1
    if (credentials.tech1.username === username && credentials.tech1.password === password) {
      set({
        isAuthenticated: true,
        user: { username, role: 'technician' },
        role: 'technician'
      });
      return { success: true, role: 'technician' };
    }

    // Check dynamic technicians
    const tech = technicians.find(t => t.username === username && t.password === password);
    if (tech) {
      set({
        isAuthenticated: true,
        user: { username, role: 'technician' },
        role: 'technician'
      });
      return { success: true, role: 'technician' };
    }

    return { success: false, error: 'Invalid credentials' };
  },

  logout: () => {
    set({
      isAuthenticated: false,
      user: null,
      role: null
    });
  },

  // Admin actions
  createTechnician: (username, email, password) => {
    const { technicians } = get();
    
    // Check if username already exists
    if (technicians.find(t => t.username === username)) {
      return { success: false, error: 'Username already exists' };
    }

    const newTech = {
      id: `tech_${Date.now()}`,
      username,
      email,
      password
    };

    set({
      technicians: [...technicians, newTech]
    });

    return { success: true, technician: newTech };
  },

  getTechnicians: () => {
    return get().technicians;
  }
}));

export default useAuthStore;