import { Component, computed, signal } from '@angular/core';
import { BannerComponent } from './banner/banner.component';
import { FormNovaTransacaoComponent } from './form-nova-transacao/form-nova-transacao.component';
import { TipoTransacao, Transacao } from './modelos/transacao';
import { InsufficientFundsError } from './insufficient-funds-error';
import { ExtratoComponent } from './extrato/extrato.component';

const operacoesTransacao: Record<
  TipoTransacao,
  (saldo: number, valor: number) => number
> = {
  [TipoTransacao.DEPOSITO]: (saldo, valor) => saldo + valor,
  [TipoTransacao.SAQUE]: (saldo, valor) => {
    if (saldo >= valor) return saldo - valor;
    else {
      alert('Saldo insuficiente para essa operação.');
      throw new InsufficientFundsError();
    }
  },
};

@Component({
  selector: 'app-root',
  imports: [BannerComponent, FormNovaTransacaoComponent, ExtratoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'anyBank';

  transacoes = signal<Transacao[]>([]);

  saldo = computed(() => {
    return this.transacoes().reduceRight(
      (saldo, transacao) =>
        operacoesTransacao[transacao.tipo](saldo, transacao.valor),
      0,
    );
  });

  processaTransacao(transacao: Transacao) {
    this.transacoes.update((listaAtual) => [transacao, ...listaAtual]);
  }
}
