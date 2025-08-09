// Builder

class UrlBuilder {
  private protocol: string = 'https';
  private host: string = 'example.com';
  private pathSegments: string[] = [];
  private query: Record<string, string> = {};

  setProtocol(protocol: string): this { this.protocol = protocol; return this; }
  setHost(host: string): this { this.host = host; return this; }
  addPath(segment: string): this { this.pathSegments.push(segment); return this; }
  setQuery(key: string, value: string): this { this.query[key] = value; return this; }

  build(): string {
    const path = this.pathSegments.map(encodeURIComponent).join('/');
    const queryStr = Object.entries(this.query).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join('&');
    return `${this.protocol}://${this.host}/${path}${queryStr ? '?' + queryStr : ''}`;
  }
}

const url = new UrlBuilder()
  .setHost('api.example.com')
  .addPath('v1')
  .addPath('users')
  .setQuery('page', '1')
  .build();
console.log(url);

