import { test } from "@playwright/test";

type AsyncMethod<This, Args extends any[], R> = (this: This, ...args: Args) => Promise<R>;

export function Steps(stepName?: string) {
  return function <This, Args extends any[], R>(
    originalMethod: AsyncMethod<This, Args, R>,
    context: ClassMethodDecoratorContext<This, AsyncMethod<This, Args, R>>
  ) {
    return async function (this: This, ...args: Args): Promise<R> {
      const methodDetails = `${(this as any)?.constructor?.name ?? "Unknown"}.${String(context.name)}`;
      const name = stepName ? `${_replacePlaceholders(stepName, args)} - ${methodDetails}` : methodDetails;

      return test.step(name, async () => originalMethod.apply(this, args));
    };
  };
}

function _replacePlaceholders(template: string, values: unknown[]): string {
  for (const value of values) {
    if (typeof value === "string" || typeof value === "number") {
      template = template.replace(/{(.*?)}/, String(value));
    }
  }
  return template;
}