import { Component, signal } from '@angular/core';
import { DB } from '../db';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html',
  styleUrls: ['./usuarios.css']
})

export class Usuarios {
  datos = new DB();
  user = this.datos.users[0];
  masde1 = false;
  showList = false;

  searchId: number | null = null;

  // Formulario unificado para agregar/editar
  formUser = { id: 0, name: '', age: 0, email: '' };
  editing = false; // Indica si estamos editando

  // Inicializar contador al cargar el componente
  ngOnInit(): void {
    this.contador();
  }
  contador() {
    this.masde1 = this.datos.counUsers() > 0;
  }

  searchById() {
    if (!this.searchId) { alert('Ingresa un id válido.'); return; }
    const found = this.datos.getById(this.searchId);
    if (found) {
      this.user = found;
      this.searchId = null;
      this.showList = false;
    } else {
      alert('Usuario no encontrado.');
    }
  }

  mostrar() {
    this.showList = !this.showList;
  }

  addOrUpdateUser() {
    if (!this.formUser.name || !this.formUser.age || !this.formUser.email) return;

    if (this.editing) {
      // Editar usuario existente
      this.datos.editUser(this.formUser.id, {
        name: this.formUser.name,
        age: this.formUser.age,
        email: this.formUser.email
      });
      this.editing = false;
    } else {
      // Agregar nuevo usuario con ID automático
      const newId = this.datos.users.length ? Math.max(...this.datos.users.map(u => u.id)) + 1 : 1;
      const { name, age, email } = this.formUser;
      this.datos.addUser({ id: newId, name, age, email });

    }

    // Limpiar formulario
    this.formUser = { id: 0, name: '', age: 0, email: '' };
    this.contador();
  }

  deleteUser(id: number) {
    this.datos.deleteUser(id);
    this.contador();
  }

  editUser(user: any) {
    this.formUser = { ...user };
    this.editing = true;
  }
}

