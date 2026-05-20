// ============================================================
// SOTAD — Base de Datos Simulada (localStorage)
// ============================================================

const DB = {
  // ── Inicializar con datos de muestra ─────────────────────
  init() {
    if (!localStorage.getItem('sotad_initialized')) {
      this.seed();
      localStorage.setItem('sotad_initialized', '1');
    }
  },

  seed() {
    // Usuarios
    const users = [
      { id: 'u1', nombre: 'Andrés Ramírez', email: 'admin@sotad.co', password: 'admin123', rol: 'admin', hogarId: 'h1', avatar: 'AR' },
      { id: 'u2', nombre: 'Valentina Ramírez', email: 'vale@sotad.co', password: '123456', rol: 'miembro', hogarId: 'h1', avatar: 'VR' },
      { id: 'u3', nombre: 'Mariana Torres', email: 'mari@sotad.co', password: '123456', rol: 'miembro', hogarId: 'h1', avatar: 'MT' },
      { id: 'u4', nombre: 'Juan Ramírez', email: 'juan@sotad.co', password: '123456', rol: 'miembro', hogarId: 'h1', avatar: 'JR' },
      { id: 'u5', nombre: 'Sofía Ramírez', email: 'sofi@sotad.co', password: '123456', rol: 'miembro', hogarId: 'h1', avatar: 'SR' },
    ];

    // Hogar
    const hogares = [
      { id: 'h1', nombre: 'Familia Ramírez', adminId: 'u1', codigo: 'FAM-2026' }
    ];

    // Tareas
    const tareas = [
      { id: 't1', nombre: 'Lavar los platos', descripcion: 'Limpiar y secar la vajilla usada en el almuerzo.', fecha: '13/04/26', hora: '10:00 AM', asignadoA: 'u2', estado: 'En proceso', hogarId: 'h1', creadoPor: 'u1' },
      { id: 't2', nombre: 'Comprar pan', descripcion: 'Ir a la panadería por un pan con queso.', fecha: '10/04/26', hora: '08:00 AM', asignadoA: 'u3', estado: 'Completo', hogarId: 'h1', creadoPor: 'u1' },
      { id: 't3', nombre: 'Limpiar ventanas', descripcion: 'Usar desengrasante en los vidrios de la sala y el balcón.', fecha: '15/04/26', hora: '02:00 PM', asignadoA: 'u4', estado: 'En proceso', hogarId: 'h1', creadoPor: 'u1' },
      { id: 't4', nombre: 'Lavar ropa', descripcion: 'Separar prendas blancas de color y poner un ciclo normal.', fecha: '13/04/26', hora: '11:00 AM', asignadoA: null, estado: 'Pendiente', hogarId: 'h1', creadoPor: 'u1' },
      { id: 't5', nombre: 'Cortar cesped', descripcion: 'Mantener el jardín a una altura de 5 cm y recoger restos.', fecha: '13/04/26', hora: '10:30 AM', asignadoA: 'u5', estado: 'En proceso', hogarId: 'h1', creadoPor: 'u1' },
      { id: 't6', nombre: 'Cocinar', descripcion: 'Preparar el almuerzo con pollo y vegetales.', fecha: '13/04/26', hora: '11:30 AM', asignadoA: 'u4', estado: 'Completo', hogarId: 'h1', creadoPor: 'u1' },
      { id: 't7', nombre: 'Sacar Basura', descripcion: 'Llevar las bolsas de residuos al contenedor antes de las 8 PM.', fecha: '14/04/26', hora: '07:00 PM', asignadoA: null, estado: 'Pendiente', hogarId: 'h1', creadoPor: 'u1' },
      { id: 't8', nombre: 'Hacer cama', descripcion: 'Estirar las sábanas y sacudir las almohadas al despertar.', fecha: '11/04/26', hora: '06:00 AM', asignadoA: 'u2', estado: 'En proceso', hogarId: 'h1', creadoPor: 'u1' },
      { id: 't9', nombre: 'Barrer sala', descripcion: 'Barrer y trapear la sala y el comedor.', fecha: '12/04/26', hora: '09:00 AM', asignadoA: 'u3', estado: 'Completo', hogarId: 'h1', creadoPor: 'u1' },
      { id: 't10', nombre: 'Limpiar baño', descripcion: 'Desinfectar sanitario, lavamanos y ducha.', fecha: '15/04/26', hora: '03:00 PM', asignadoA: 'u2', estado: 'Pendiente', hogarId: 'h1', creadoPor: 'u1' },
    ];

    localStorage.setItem('sotad_users', JSON.stringify(users));
    localStorage.setItem('sotad_hogares', JSON.stringify(hogares));
    localStorage.setItem('sotad_tareas', JSON.stringify(tareas));
  },

  // ── CRUD Genérico ─────────────────────────────────────────
  getAll(tabla) {
    return JSON.parse(localStorage.getItem(`sotad_${tabla}`) || '[]');
  },
  save(tabla, data) {
    localStorage.setItem(`sotad_${tabla}`, JSON.stringify(data));
  },

  // ── Usuarios ──────────────────────────────────────────────
  getUsers() { return this.getAll('users'); },
  getUserById(id) { return this.getAll('users').find(u => u.id === id); },
  getUsersByHogar(hogarId) { return this.getAll('users').filter(u => u.hogarId === hogarId); },

  login(email, password) {
    return this.getAll('users').find(u => u.email === email && u.password === password) || null;
  },

  register(nombre, email, password) {
    const users = this.getAll('users');
    if (users.find(u => u.email === email)) return { error: 'El correo ya está registrado.' };
    const newUser = {
      id: 'u' + Date.now(),
      nombre, email, password,
      rol: 'miembro',
      hogarId: 'h1',
      avatar: nombre.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2)
    };
    users.push(newUser);
    this.save('users', users);
    return { user: newUser };
  },

  updateUser(id, fields) {
    const users = this.getAll('users');
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return false;
    users[idx] = { ...users[idx], ...fields };
    this.save('users', users);
    return true;
  },

  deleteUser(id) {
    const users = this.getAll('users').filter(u => u.id !== id);
    this.save('users', users);
  },

  // ── Tareas ────────────────────────────────────────────────
  getTareas() { return this.getAll('tareas'); },
  getTareasByHogar(hogarId) { return this.getAll('tareas').filter(t => t.hogarId === hogarId); },
  getTareasByUser(userId) { return this.getAll('tareas').filter(t => t.asignadoA === userId); },

  addTarea(tarea) {
    const tareas = this.getAll('tareas');
    const nueva = { id: 't' + Date.now(), ...tarea };
    tareas.push(nueva);
    this.save('tareas', tareas);
    return nueva;
  },

  updateTarea(id, fields) {
    const tareas = this.getAll('tareas');
    const idx = tareas.findIndex(t => t.id === id);
    if (idx === -1) return false;
    tareas[idx] = { ...tareas[idx], ...fields };
    this.save('tareas', tareas);
    return true;
  },

  deleteTarea(id) {
    const tareas = this.getAll('tareas').filter(t => t.id !== id);
    this.save('tareas', tareas);
  },

  // ── Sesión ────────────────────────────────────────────────
  setSession(user) { localStorage.setItem('sotad_session', JSON.stringify(user)); },
  getSession() { return JSON.parse(localStorage.getItem('sotad_session') || 'null'); },
  clearSession() { localStorage.removeItem('sotad_session'); },
};
