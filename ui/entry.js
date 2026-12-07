if (new URL(location.href).searchParams.get('td') === '1') {
  const {mountTieuDuyen} = await import('./tieu-duyen.js');
  await mountTieuDuyen();
} else {
  await import('./app.js');
}
