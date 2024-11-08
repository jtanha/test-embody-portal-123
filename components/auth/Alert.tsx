// "use client"

// import React from "react";


// const wait = () => new Promise((resolve) => setTimeout(resolve, 1000));

// export default function Alert({isOpen}) {
// 	const [open, setOpen] = React.useState(isOpen);

// 	return (
// 		<AlertDialog.Root open={open} onOpenChange={setOpen}>
// 			<AlertDialog.Trigger>Open</AlertDialog.Trigger>
// 			<AlertDialog.Portal>
// 				<AlertDialog.Overlay />
// 				<AlertDialog.Content>
// 					<form
// 						onSubmit={(event) => {
// 							wait().then(() => setOpen(false));
// 							event.preventDefault();
// 						}}
// 					>
// 						{/** some inputs */}
// 						<button type="submit">Submit</button>
// 					</form>
// 				</AlertDialog.Content>
// 			</AlertDialog.Portal>
// 		</AlertDialog.Root>
// 	);
// };
