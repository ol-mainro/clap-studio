const dripsPath =
  'M1920 288.326c-110.231-4.798-134.428-121.68-301.124-121.68s-190.894 116.883-301.124 121.68h-15.779c-132.623-3.764-163.287-72.283-366.071-72.283s-233.445 68.519-366.071 72.283h-8.154C384.543 282.678 408.027 100 281.156 100c-123.98 0-102.173 182.678-274.845 188.326H0V300h1920v-11.674z';

const makeDripsBg = (color: string) => {
  const encoded = encodeURIComponent(
    `<svg preserveAspectRatio='none' viewBox='0 100 1920 200' height='100%' width='100%' xmlns='http://www.w3.org/2000/svg'><path d='${dripsPath}' fill='${color}'/></svg>`
  );
  return `url("data:image/svg+xml,${encoded}")`;
};

export interface WaveDripsProps {
  color: string;
  bgColor: string;
  className?: string;
}

export const WaveDrips = ({ color, bgColor, className }: WaveDripsProps) => (
  <div
    className={`wave-divider${className ? ' ' + className : ''}`}
    style={{ backgroundImage: makeDripsBg(color), backgroundColor: bgColor }}
  />
);
