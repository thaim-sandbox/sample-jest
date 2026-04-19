const spyLog = jest.spyOn(console, 'log');
spyLog.mockImplementation(x => x);


test('test', () => {
  require('./script');

  expect(console.log).toBeCalled();
});
