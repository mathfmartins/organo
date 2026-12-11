export class InsufficientFundsError extends Error {
  constructor() {
    super('Saldo insuficiente para realizar o saque');
    this.name = 'InsufficientFundsError';
  }
}
