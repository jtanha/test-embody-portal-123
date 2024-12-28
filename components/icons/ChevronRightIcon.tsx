type IconProps = React.HTMLAttributes<SVGElement>;

export default function ChevronRightIcon(iconProps: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            {...iconProps}
        >
            <path d="M8.4007 1.2002L6.7207 3.0002L15.6007 12.0002L6.7207 21.0002L8.4007 22.8002L19.2007 12.0002L8.4007 1.2002Z" />
        </svg>
    )
}