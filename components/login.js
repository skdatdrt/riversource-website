(() => {
  const { mount, current } = Site;
  const isClient = current === 'gpc';
  const id = isClient ? '5' : '2';
  mount(
    'login',
    /* HTML */ `<form data-form="Login is not connected in this preview." ${isClient ? '' : ' data-r'}>
      <h2>${isClient ? 'Client' : 'Investor'} Login</h2>
      <div><label for="u${id}">User name</label><input id="u${id}" autocomplete="username" /></div>
      <div>
        <label for="pw${id}">Password</label
        ><input id="pw${id}" type="password" autocomplete="current-password" />
      </div>
      <button class="cta">Log in <span aria-hidden="true">→</span></button>
      <div class="msg" role="status"></div>
    </form>`,
  );
})();
