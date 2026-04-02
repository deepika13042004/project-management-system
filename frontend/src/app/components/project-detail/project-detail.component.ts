import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html'
})
export class ProjectDetailComponent implements OnInit {
  project: any = null;
  tasks: any[] = [];
  users: any[] = [];
  newTask = {
    project_id: 0,
    title: '',
    description: '',
    status: 'todo',
    priority: 'Medium',
    due_date: '',
    assignee_id: null,
    progress: 0
  };

  constructor(private route: ActivatedRoute, private projectService: ProjectService) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      this.newTask.project_id = id;
      this.loadProject(id);
      this.loadUsers();
    });
  }

  loadProject(id: number): void {
    this.projectService.getProject(id).subscribe((data: any) => {
      this.project = data.project;
      this.tasks = data.tasks;
    });
  }

  loadUsers(): void {
    this.projectService.getUsers().subscribe((users: any) => {
      this.users = users;
    });
  }

  addTask(): void {
    if (!this.newTask.title) {
      return;
    }
    this.projectService.createTask(this.newTask).subscribe(() => {
      this.newTask.title = '';
      this.newTask.description = '';
      this.newTask.due_date = '';
      this.newTask.assignee_id = null;
      this.newTask.progress = 0;
      this.loadProject(this.project.id);
    });
  }

  updateStatus(task: any, status: string): void {
    this.projectService.updateTask(task.id, { ...task, status }).subscribe(() => {
      task.status = status;
    });
  }

  getAssigneeName(task: any): string {
    const user = this.users.find(u => u.id === task.assignee_id);
    return user ? user.name : 'Unassigned';
  }
}
