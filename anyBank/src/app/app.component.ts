import { Component, computed, signal } from '@angular/core';
import { BannerComponent } from './banner/banner.component';
import { FormNovaTransacaoComponent } from './form-nova-transacao/form-nova-transacao.component';
import { TipoTransacao, Transacao } from './modelos/transacao';

@Component({
  selector: 'app-root',
  imports: [BannerComponent, FormNovaTransacaoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  transacoes = signal<Transacao[]>([]);

  saldo = computed(() => {
    return this.transacoes().reduce((acc, curr) => {
      switch (curr.tipo) {
        case TipoTransacao.DEPOSITO:
          return acc + curr.valor;
        case TipoTransacao.SAQUE:
          return acc - curr.valor;

        default:
          throw new Error('Tipo de transação não indentificado.');
      }
    }, 0);
  });

  processaTransacao(transacao: Transacao) {
    this.transacoes.update((listaAtual) => [transacao, ...listaAtual]);
    console.log(this.transacoes());
  }
  title = 'anyBank';
}
