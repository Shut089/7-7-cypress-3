declare namespace Cypress {
  interface Chainable {
    apiCreateUser(overrides?: Partial<{ id: number; firstName: string; surName: string }>): Chainable<Response<any>>;
    apiGetUser(id: number, options?: Partial<RequestOptions>): Chainable<Response<any>>;
    apiUpdateUser(id: number, firstName: string, surName: string): Chainable<Response<any>>;
    apiDeleteUser(id: number, options?: Partial<RequestOptions>): Chainable<Response<any>>;
  }
}
