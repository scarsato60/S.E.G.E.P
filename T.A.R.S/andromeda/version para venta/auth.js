// auth.js - Sistema de verificación de autenticación y roles
(function() {
  // Base de datos de usuarios con roles y permisos
  const users = {
    'T.A.R.S': { 
      password: '140723', 
      role: 'admin',
      permissions: ['view', 'add', 'edit', 'delete', 'export', 'manage_inventory']
    },
    'K.I.P.P': { 
      password: '280945', 
      role: 'editor',
      permissions: ['view', 'add'] 
    },
    'C.A.S.E': { 
      password: '310562', 
      role: 'supplier',
      permissions: ['view', 'add_supplies'] 
    },
    'P.L.E.X': { 
      password: '170389', 
      role: 'viewer',
      permissions: ['view'] 
    }
  };

  // Verificar si el usuario está autenticado
  function checkAuth() {
    const isLoggedIn = localStorage.getItem('andromedaLoggedIn') === 'true';
    const loginTime = parseInt(localStorage.getItem('andromedaLoginTime') || '0');
    const currentTime = new Date().getTime();
    const sessionDuration = 2 * 60 * 60 * 1000; // 2 horas en milisegundos
    
    // Si no está logueado o la sesión expiró
    if (!isLoggedIn || (currentTime - loginTime) > sessionDuration) {
      // Redirigir al login
      window.location.href = 'login.html';
      return false;
    }
    
    return true;
  }
  
  // Función para cerrar sesión
  function logout() {
    localStorage.removeItem('andromedaLoggedIn');
    localStorage.removeItem('andromedaUser');
    localStorage.removeItem('andromedaUserRole');
    localStorage.removeItem('andromedaLoginTime');
    window.location.href = 'login.html';
  }
  
  // Obtener información del usuario actual
  function getCurrentUser() {
    return localStorage.getItem('andromedaUser');
  }

  // Obtener rol del usuario actual
  function getCurrentRole() {
    return localStorage.getItem('andromedaUserRole');
  }

  // Verificar si el usuario tiene un permiso específico
  function hasPermission(permission) {
    const userRole = getCurrentRole();
    const username = getCurrentUser();
    if (!userRole || !username) return false;
    
    return users[username]?.permissions.includes(permission) || false;
  }

  // Función de login para ser llamada desde login.html
  function login(username, password) {
    if (users[username] && users[username].password === password) {
      // Login exitoso - guardar datos de sesión
      localStorage.setItem('andromedaLoggedIn', 'true');
      localStorage.setItem('andromedaUser', username);
      localStorage.setItem('andromedaUserRole', users[username].role);
      localStorage.setItem('andromedaLoginTime', new Date().getTime());
      
      return true;
    }
    return false;
  }
  
  // Exponer funciones al ámbito global
  window.auth = {
    check: checkAuth,
    logout: logout,
    getUser: getCurrentUser,
    getRole: getCurrentRole,
    hasPermission: hasPermission,
    login: login
  };
})();