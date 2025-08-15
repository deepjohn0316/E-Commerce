import { register } from './authService.js';

const createAdmin = async () => {
  try {
    await register('admin@example.com', 'password123', 'Admin', 'User', 'admin');
    console.log('Admin user created successfully!');
  } catch (error) {
    console.error('Error creating admin user:', error);
  }
};

createAdmin();
