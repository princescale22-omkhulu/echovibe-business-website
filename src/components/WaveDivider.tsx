interface WaveDividerProps {
  variant: 'surface-to-cream' | 'cream-to-surface';
}

export function WaveDivider({ variant }: WaveDividerProps) {
  if (variant === 'surface-to-cream') {
    return (
      <div
        className="w-full overflow-hidden leading-none bg-[#FDF8F7]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 64"
          fill="none"
          className="w-full h-10 md:h-16 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 32C240 64 480 0 720 32C960 64 1200 0 1440 32V64H0V32Z"
            fill="#EAE1D8"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="w-full overflow-hidden leading-none bg-[#EAE1D8]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 64"
        fill="none"
        className="w-full h-10 md:h-16 block"
        preserveAspectRatio="none"
      >
        <path
          d="M0 16C360 64 1080 -16 1440 40V64H0V16Z"
          fill="#FDF8F7"
        />
      </svg>
    </div>
  );
}
