import routes from './routes';

describe('authentication routes', () => {
  it('keeps the marketing page public at the site root', () => {
    const landing = routes.find(route => route.name === 'landing');

    expect(landing.path).toBe('/');
    expect(landing.meta.ignoreSession).toBe(true);
  });

  const loginRoute = routes.find(route => route.name === 'login');
  const ssoLoginRoute = routes.find(route => route.name === 'sso_login');

  it('preserves Shopify return parameters as a billing redirect', () => {
    const props = loginRoute.props({
      query: {
        plan_handle: 'growth',
        shop: 'store.myshopify.com',
      },
    });

    expect(props.redirectUrl).toBe(
      'settings/billing?plan_handle=growth&shop=store.myshopify.com'
    );
  });

  it('keeps an explicit login redirect', () => {
    const props = loginRoute.props({
      query: {
        redirect_url: 'accounts/42/dashboard',
        shop: 'store.myshopify.com',
      },
    });

    expect(props.redirectUrl).toBe('accounts/42/dashboard');
  });

  it('passes the login redirect into SAML sign-in', () => {
    const props = ssoLoginRoute.props({
      query: {
        redirect_url:
          'settings/billing?plan_handle=growth&shop=store.myshopify.com',
      },
    });

    expect(props.redirectUrl).toBe(
      'settings/billing?plan_handle=growth&shop=store.myshopify.com'
    );
  });
});
