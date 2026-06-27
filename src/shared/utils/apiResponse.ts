export const ok = (data: any = null, message = 'Success', meta?: any) => ({
  success: true,
  data,
  message,
  ...(meta ? { meta } : {}),
});
export const fail = (message: string, code = 'ERROR', details: any[] = []) => ({
  success: false,
  error: { code, message, details },
});
