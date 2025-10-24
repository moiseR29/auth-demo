import cors from 'cors';

export class Cors {
  static configure(): cors.CorsOptions {
    return {
      origin: '*',
      methods: ['POST', 'OPTIONS'],
      credentials: true,
    };
  }
}
