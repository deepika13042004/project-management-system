import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html'
})
export class ProjectsComponent implements OnInit {
  projects: any[] = [];
  users: any[] = [];
  newProject = {
    name: '',
    description: '',
    status: 'planning',
    start_date: '',
    due_date: '',
    budget: 0,
    actual_cost: 0
  };

  constructor(private projectService: ProjectService, private router: Router) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.projectService.getProjects().subscribe((projects: any) => {
      this.projects = projects;
    });
  }

  addProject(): void {
    if (!this.newProject.name) {
      return;
    }
    this.projectService.createProject(this.newProject).subscribe(() => {
      this.newProject = {
        name: '',
        description: '',
        status: 'planning',
        start_date: '',
        due_date: '',
        budget: 0,
        actual_cost: 0
      };
      this.loadProjects();
    });
  }

  openProject(project: any): void {
    this.router.navigate(['/projects', project.id]);
  }
}
