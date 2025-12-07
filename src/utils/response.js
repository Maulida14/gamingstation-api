export const success = (res, message, data = null) => {
  res.json({ message, data });
};
