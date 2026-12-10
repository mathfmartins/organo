import { Component, computed, signal } from '@angular/core';
import { BannerComponent } from './banner/banner.component';
import { FormNovaTransacaoComponent } from './form-nova-transacao/form-nova-transacao.component';
import { TipoTransacao, Transacao } from './modelos/transacao';

const operacoesTransacao: Record<
  TipoTransacao,
  (saldo: number, valor: number) => number
> = {
  [TipoTransacao.DEPOSITO]: (saldo, valor) => saldo + valor,
  [TipoTransacao.SAQUE]: (saldo, valor) => saldo - valor,
};

@Component({
  selector: 'app-root',
  imports: [BannerComponent, FormNovaTransacaoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  transacoes = signal<Transacao[]>([]);

  saldo = computed(() => {
    return this.transacoes().reduce(
      (saldo, transacao) =>
        operacoesTransacao[transacao.tipo](saldo, transacao.valor),
      0,
    );
  });

  processaTransacao(transacao: Transacao) {
    this.transacoes.update((listaAtual) => [transacao, ...listaAtual]);
    console.log(this.transacoes());
  }
  title = 'anyBank';
}
