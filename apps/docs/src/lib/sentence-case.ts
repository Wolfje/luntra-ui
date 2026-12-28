/** `AlertDialog` becomes `Alert dialog`, and `OTPField` becomes `OTP field`. */
export const sentenceCase = (name: string) =>
  name
    .replace(/([a-z\d])([A-Z])/g, '$1 $2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
    .replace(/ [A-Z](?=[a-z])/g, (start) => start.toLowerCase())
