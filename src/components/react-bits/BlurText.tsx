type BlurTextProps = {
  text?: string;
  delay?: number;
  className?: string;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  threshold?: number;
  stepDuration?: number;
  trigger?: "view" | "load";
  color?: string;
  onAnimationComplete?: () => void;
};

export default function BlurText({
  text = "",
  className = "",
  color,
}: BlurTextProps) {
  return (
    <span className={className} style={{ color }}>
      {text}
    </span>
  );
}
