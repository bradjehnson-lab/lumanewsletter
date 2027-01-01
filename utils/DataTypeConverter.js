function getArrayFromProxy(proxy) {
  if (!proxy || proxy.length <= 0) return [];

  let newArray = [];
  proxy.forEach((item, index) => {
    newArray.push(item);
  });
  return newArray;
}

export { getArrayFromProxy };
