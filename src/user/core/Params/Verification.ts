import { ObjectProperty } from '@shared/core/common';

interface VerificationRaw {
  documents: boolean;
  verified: boolean;
}

export class Verification extends ObjectProperty<VerificationRaw> {
  constructor(value: VerificationRaw) {
    super(value);
    this.isValid();
  }

  isVerified(): boolean {
    return this.value.verified;
  }

  documentProvider(): boolean {
    return this.value.documents;
  }

  private isValid() {
    const { documents, verified } = this.value;
    if (documents === null || documents === undefined)
      this.value.documents = false;
    else this.value.documents = true;
    if (verified === null || verified === undefined)
      this.value.verified = false;
    else this.value.verified = true;
  }
}
