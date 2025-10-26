export const zodE = () => {
  //   return (issue: z.core.$ZodIssue) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (issue: any) => {
    let message: string = "";

    switch (issue.code) {
      case "invalid_type":
        if (issue.input === undefined) {
          message = "Required";
        } else {
          message = `Expected ${issue.expected}, got ${typeof issue.input}`;
        }
        break;

      case "too_big":
        if (issue.type === "string") {
          message = `Maximum ${issue.maximum} characters`;
        } else if (issue.type === "array") {
          message = `Maximum ${issue.maximum} items`;
        } else {
          message = `Value too large`;
        }
        break;

      case "too_small":
        if (issue.type === "string") {
          message =
            issue.minimum === 1
              ? "Required"
              : `Minimum ${issue.minimum} characters`;
        } else if (issue.type === "array") {
          message = `Minimum ${issue.minimum} items`;
        } else {
          message = `Value too small`;
        }
        break;

      case "invalid_format":
        if (issue.validation === "email") {
          message = "Invalid email";
        } else {
          message = "Invalid format";
        }
        break;

      default:
        message = "Invalid input";
    }

    return { message };
  };
};
