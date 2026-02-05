import { Component, OnInit } from '@angular/core';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-host-panel',
  templateUrl: './host-panel.component.html',
  styleUrls: ['./host-panel.component.css']
})
export class HostPanelComponent implements OnInit {
  queue: any[] = [];
  currentPatient: any = null;

  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.loadQueue();
    this.loadCurrentPatient();
  }

  loadQueue() {
    this.patientService.getQueue().subscribe({
      next: (data) => (this.queue = data),
      error: (err) => console.error('Error cargando cola', err)
    });
  }

  loadCurrentPatient() {
    this.patientService.getCurrentPatient().subscribe({
      next: (data) => (this.currentPatient = data),
      error: (err) => console.error('Error cargando paciente actual', err)
    });
  }

  callPatient(patient: any) {
    this.patientService.callPatient(patient.id).subscribe({
      next: (data) => {
        this.currentPatient = data;
        this.loadQueue();
      },
      error: (err) => console.error('Error al llamar paciente', err)
    });
  }

  finishCall() {
    if (!this.currentPatient) return;
    this.patientService.finishCall(this.currentPatient.id).subscribe({
      next: () => {
        this.currentPatient = null;
        this.loadQueue();
      },
      error: (err) => console.error('Error al finalizar llamada', err)
    });
  }
}
