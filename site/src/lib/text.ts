const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'];

/** Replaces {count} with the number in words, so copy keeps up with the lists. */
export const withCount = (text: string, n: number) => text.replace('{count}', words[n] ?? String(n));
