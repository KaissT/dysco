import { Component, Input, Output, EventEmitter, ViewChild, ElementRef, AfterViewInit, OnChanges, OnDestroy, SimpleChanges } from "@angular/core";
import { Chart, ChartConfiguration, ChartType, registerables, ActiveElement, ChartEvent } from "chart.js";
import { Game } from "../../models/game.model";


Chart.register(...registerables);

@Component({
  selector: 'app-stats-chart',
  templateUrl: './stats-chart.component.html',
  styleUrls: ['./stats-chart.component.scss']
}) export class StatsChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @ViewChild('chart') private myChart!: ElementRef<HTMLCanvasElement>;
  private chart!: Chart;

  @Input() data: Game[] = [];

  @Output() gameClicked: EventEmitter<Game> = new EventEmitter<Game>();

  ngAfterViewInit(): void {
    this.createChart();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && !changes['data'].firstChange) {
      this.updateChart();
    }
  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }

  updateChart(): void {
    if (this.chart) {
      this.chart.destroy();
    }
    this.createChart();
  }

  createChart(): void {
    if (!this.data || this.data.length === 0) return;

    const ctx = this.myChart.nativeElement.getContext('2d')!;

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: this.data.map(game => {
          const d = new Date(game.date);
          return d.toLocaleDateString();
        }),
        datasets: [{
          label: 'Précision (%)',
          data: this.data.map(game => Math.round((game.score / game.scoreMax) * 100)),
          backgroundColor: 'rgba(93, 173, 226, 0.2)',
          borderColor: '#2C3E50',
          borderWidth: 3,
          pointBackgroundColor: '#F4978E',
          pointBorderColor: '#2C3E50',
          pointRadius: 6,
          pointHoverRadius: 8,
          tension: 0.3,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: 'Précision : ' + (this.data[0]?.program?.name || 'Programme'),
            font: {
              family: 'Syne',
              size: 18,
              weight: 'bold'
            },
            color: '#2C3E50'
          },
          tooltip: {
            backgroundColor: '#F8F6F0',
            titleColor: '#2C3E50',
            bodyColor: '#2C3E50',
            borderColor: '#2C3E50',
            borderWidth: 2,
            padding: 12,
            displayColors: false,
            callbacks: {
              label: (context) => `Précision: ${context.raw}%`
            }
          }
        },
        scales: {
          y: {
            min: 0,
            max: 100,
            ticks: {
              stepSize: 20,
              callback: (value) => value + '%'
            }
          },
          x: {
            grid: { display: false }
          }
        },
        onClick: (e: ChartEvent, elements: ActiveElement[]) => {
          if (elements.length > 0) {
            const index = elements[0].index;
            this.gameClicked.emit(this.data[index]);
          }
        }
      }
    });
  }
}
