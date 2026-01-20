import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { delay } from 'rxjs';
import { ProjectListServices } from '../services/project-list-services';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, ChartData, ChartOptions, registerables } from 'chart.js';
import { project_list } from '../project-list/project_list.dto';

// IMPORTANT: You must register Chart.js components
Chart.register(...registerables);

@Component({
  selector: 'app-dashboard-component',
  imports: [RouterLink,BaseChartDirective,RouterLinkActive],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.css',
})
export class DashboardComponent implements OnInit {
  public stats = {
    total: 0,
    closed: 0,
    running: 0,
    delay: 0,
    cancelled: 0
  };
// Define chart data structure
  public barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [
      { data: [], label: 'Total', backgroundColor: '#045089' },
      { data: [], label: 'Closed', backgroundColor: '#448a44' },
    ]
  };

  // public barChartOptions: ChartOptions<'bar'> = {
  //   responsive: true,
  //   maintainAspectRatio: false,
  //   plugins: {
  //     legend: { position: 'bottom' }
  //   }
  // };

  constructor(private projectService: ProjectListServices) {}

  ngOnInit() {
  this.projectService.project$.subscribe((data) => {
    console.log("DASHBOARD LIVE UPDATE:", data); // Check if this triggers when you edit the list
    if (data && data.length > 0) {
      this.calculateStats(data);
      this.updateChart(data);
    }
  });
  }

  private calculateStats(projects: any[]) {
    this.stats.total = projects.length;
    this.stats.closed = projects.filter(p => p.status === 'Closed').length;
    this.stats.running = projects.filter(p => p.status === 'Running').length;
    this.stats.cancelled = projects.filter(p => p.status === 'Cancelled').length;
    
    // Logic for 'Closure Delay' (example: Running projects past their end date)
    this.stats.delay = projects.filter(p => p.status === 'Running' && new Date(p.endDate) < new Date()).length;
  }

updateChart(projects: any[]) {
  // Debug: See what the projects actually look like
  console.log('Mapping projects:', projects[0]); 

  // Use a fallback to prevent 'undefined' labels
  const depts = [...new Set(projects.map(p => p.department || 'Unknown'))];
  
  if (depts.length === 0 || (depts.length === 1 && depts[0] === 'Unknown')) {
    console.warn('No departments found. Check if the property name is correct.');
    return;
  }

  const totalData = depts.map(d => projects.filter(p => (p.department || 'Unknown') === d).length);
  const closedData = depts.map(d => projects.filter(p => (p.department || 'Unknown') === d && p.status === 'Closed').length);

  // Use a fresh object to trigger ng2-charts update
  this.barChartData = {
    labels: depts,
    datasets: [
      { data: totalData, label: 'Total', backgroundColor: '#045089' },
      { data: closedData, label: 'Closed', backgroundColor: '#448a44' }
    ]
  };
}

public barChartOptions: any = {
  responsive: true,
  scales: {
    y: {
      beginAtZero: true,
      // This part controls the intervals
      ticks: {
        stepSize: 5, // This forces the 0, 5, 10, 15... range
      },
      // Optional: Set a max value if you want a fixed height
      suggestedMax: 20 
    },
    x: {
      grid: {
        display: false // Matches the clean look 
      }
    }
  },
  plugins: {
    legend: {
      position : 'bottom',
      display: true // Hide if you are using your own custom legend
    }
  }
};
}
