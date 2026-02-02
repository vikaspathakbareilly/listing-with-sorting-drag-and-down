import { Component,OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import{SortingPipePipe} from "./sorting-pipe.pipe"
import {CdkDrag} from '@angular/cdk/drag-drop';
import { DragDropModule, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SortingPipePipe, DragDropModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private readonly STORAGE_KEY = 'user_data_list';
  users = [
    { id: 1, name: "vikas", amount: 2000 },
    { id: 2, name: "abc", amount: 2050 },
    { id: 5, name: "xyz", amount: 5000 },
    { id: 7, name: "cdf", amount: 1000 }
  ];
 userForm: FormGroup;
  isEditMode = false;
  editIndex: number | null = null;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      amount: [0, [Validators.required, Validators.min(1)]]
    });
  }
selectedUserId: number | null = null;

// Prepare the ID for deletion
prepareDelete(id: number) {
  this.selectedUserId = id;
}

confirmDelete() {
    if (this.selectedUserId !== null) {
      this.users = this.users.filter(user => user.id !== this.selectedUserId);
      this.saveData(); // Save after Delete
      this.selectedUserId = null;
      document.getElementById('closeDeleteModal')?.click();
    }
  }
  
   openAddModal() {
    this.isEditMode = false;
    this.userForm.reset({ amount: 0 });
  }
  openEditModal(user: any, index: number) {

    console.log("vikas")
    this.isEditMode = true;
    this.editIndex = index;
    this.userForm.patchValue(user);
  }
 saveUser() {
    if (this.userForm.valid) {
      const userData = this.userForm.value;
      if (this.isEditMode && this.editIndex !== null) {
        this.users[this.editIndex] = { ...this.users[this.editIndex], ...userData };
      } else {
        const newId = Date.now();
        this.users.push({ id: newId, ...userData });
      }
      this.saveData(); // Save after Add/Update
      this.userForm.reset();
      document.getElementById('closeModal')?.click();
    }
  }

  private saveData() {
    sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.users));
  }
  ngOnInit() {
    this.loadData();
    // Sort initially by name
    // this.users.sort((a, b) => a.name.localeCompare(b.name));
  }

  drop(event: CdkDragDrop<any[]>) {
    // Update array positions based on drag result
    moveItemInArray(this.users, event.previousIndex, event.currentIndex);
  }
sortArry(){
  this.users.sort((a, b) => a.name.localeCompare(b.name));
   this.saveData();
}
onDrop(event: CdkDragDrop<any[]>) {
    moveItemInArray(this.users, event.previousIndex, event.currentIndex);

    this.sortArry()
    this.saveData(); // Save after Drag & Drop reorder
  }

   private loadData() {
    const saved = sessionStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      this.users = JSON.parse(saved);
    } else {
      // Default data if storage is empty
      this.users = [
        { id: 1, name: "vikas", amount: 2000 },
        { id: 2, name: "abc", amount: 2050 }
      ].sort((a, b) => a.name.localeCompare(b.name));
      this.saveData();
    }
  }
}