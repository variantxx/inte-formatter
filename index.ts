interface FormatOptionInterface {
  commas?: boolean;
  suffix?: boolean;
}

const suffixes = ["K", "M", "B", "T"];

export const formatInt = (
  num: number,
  option: FormatOptionInterface = { commas: false, suffix: true }
): string => {
  // Validate input
  if (!Number.isFinite(num)) {
    throw new Error("Input must be a finite number");
  }

  // Handle negative numbers
  const isNegative = num < 0;
  const absNum = Math.abs(num);

  // If number is less than 1000 or suffix is disabled, format without suffix
  if (absNum < 1000 || !option.suffix) {
    const formatted = absNum.toString();
    return (
      (isNegative ? "-" : "") +
      (option.commas
        ? formatted.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        : formatted)
    );
  }

  // Calculate the appropriate suffix based on number magnitude
  const magnitude = Math.floor(Math.log10(absNum) / 3);
  const scaled = absNum / Math.pow(10, magnitude * 3);

  // Format to one decimal place if needed, remove trailing .0
  const formatted = scaled % 1 === 0 ? scaled.toFixed(0) : scaled.toFixed(1);

  return (isNegative ? "-" : "") + formatted + suffixes[magnitude - 1];
};
