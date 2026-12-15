export default {
  fetch(request) {
    const target = new URL(request.url);
    target.protocol = 'https:';
    target.host = 'omegaowl.pages.dev';
    target.searchParams.delete('v');
    return Response.redirect(target.toString(), 308);
  }
};
