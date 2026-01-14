import { Routes } from '@angular/router';
import { PersonaListaComponent } from './components/persona-lista/persona-lista'; // Verifica la ruta del archivo
import { ChoferListaComponent } from './components/chofer-lista/chofer-lista';
import { ChoferFormularioComponent } from './components/chofer-formulario/chofer-formulario';
import { ControlListaComponent } from './components/control-lista/control-lista';
import { ControlFormularioComponent } from './components/control-formulario/control-formulario';
import { UsuarioListaComponent } from './components/usuario-lista/usuario-lista';
import { UsuarioFormularioComponent } from './components/usuario-formulario/usuario-formulario';
import { HojaListaComponent } from './components/hoja-lista/hoja-lista';
import { HojaFormularioComponent } from './components/hoja-formulario/hoja-formulario';



export const routes: Routes = [
  { path: 'personas', component: PersonaListaComponent },
  { path: 'choferes', component: ChoferListaComponent },
  { path: 'choferes/nuevo', component: ChoferFormularioComponent },
  { path: 'choferes/editar/:id', component: ChoferFormularioComponent },
  { path: 'controles', component: ControlListaComponent },
  { path: 'controles/nuevo', component: ControlFormularioComponent },
  { path: 'usuarios', component: UsuarioListaComponent },
  { path: 'usuarios/nuevo', component: UsuarioFormularioComponent },
  { path: 'hojas', component: HojaListaComponent },
  { path: 'hojas/nuevo', component: HojaFormularioComponent },
  // Redirección por defecto a personas si la URL está vacía
  { path: '', redirectTo: '/personas', pathMatch: 'full' }
];