import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TipoTransacao, Transacao } from '../modelos/transacao';

@Component({
  selector: 'app-form-nova-transacao',
  imports: [FormsModule],
  templateUrl: './form-nova-transacao.component.html',
  styleUrl: './form-nova-transacao.component.css',
})
export class FormNovaTransacaoComponent {
  valor = '';
  tipo = '';

  transacaoCriada = output<Transacao>();
  confirmarTransacao(): void {
    const transacao = new Transacao(
      this.tipo as TipoTransacao,
      Number(this.valor),
    );
    this.transacaoCriada.emit(transacao);
  }
}
