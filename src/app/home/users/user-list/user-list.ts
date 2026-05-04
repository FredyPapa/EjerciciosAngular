import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UserTitle } from '../user-title/user-title';
import { IUser } from '../interfaces/user';
import { IColumn } from '../interfaces/columns';
import { UserDetail } from '../user-detail/user-detail';
import { FormsModule } from '@angular/forms';
import { EmailValidation } from '../user-form/directives/email';
import { LengthValidator } from '../user-form/directives/length';
import { RangeValidator } from '../user-form/directives/range';
import { LimitByGender } from '../user-form/directives/limitByGender';

@Component({
  selector: 'app-user-list',
  imports: [UserTitle,UserDetail],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList {
    @Input("users") usersActive: IUser[] = [];
    @Output() onDelete: EventEmitter<number> = new EventEmitter();
    @Output() onEdit: EventEmitter<IUser> = new EventEmitter();

    columns: IColumn[] = [
    {property: "name", label: "Nombre"},
    {property: "lastname", label: "Apellido"},
    {property: "email", label: "Correo"},
    {property: "age", label: "Edad (años)"},
    {property: "gender", label: "Género"},
    {property: "actions", label: ""},
  ];

  delete(index: number) {
    this.onDelete.emit(index);
  }

  edit(user:IUser){
    this.onEdit.emit(user);
  }
}
