export class DevService {
  setLlm(isEnabled: boolean) {
    isEnabled
      ? (process.env.ENABLE_LLM = 'true')
      : (process.env.ENABLE_LLM = 'false');
  }
}
