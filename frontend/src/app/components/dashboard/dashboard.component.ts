import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  projects: any[] = [];
  totalTasks = 0;
  completedProjects = 0;
  activeProjects = 0;

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.projectService.getProjects().subscribe((projects: any) => {
      this.projects = projects;
      this.totalTasks = projects.reduce((sum: number, project: any) => sum + (project.tasks_count || 0), 0);
      this.completedProjects = projects.filter((project: any) => project.status === 'completed').length;
      this.activeProjects = projects.filter((project: any) => project.status === 'active').length;
    });
  }

  projectProgress(project: any): number {
    return project.tasks_count ? Math.round((project.completed_tasks / project.tasks_count) * 100) : 0;
  }
}
