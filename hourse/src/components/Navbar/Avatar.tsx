interface AvatarProps {
    width: string,
    height?: string,
}

export default function Avatar({width, height}: AvatarProps) {
  return (
    <div className="avatar">
      <div className={`mask mask-squircle ${width} ${height}`}>
        <img src="https://img.daisyui.com/images/profile/demo/distracted1@192.webp" />
      </div>
    </div>
  );
}
