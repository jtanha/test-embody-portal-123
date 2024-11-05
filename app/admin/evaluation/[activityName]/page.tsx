import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import { ArrowLeft } from "lucide-react";

const invoices = [
    {
        invoice: "Far below expectations",
        paymentStatus: "Paid",
        totalAmount: "$250.00",
        paymentMethod: "Credit Card",
    },
    {
        invoice: "INV002",
        paymentStatus: "Pending",
        totalAmount: "$150.00",
        paymentMethod: "PayPal",
    },
    {
        invoice: "INV003",
        paymentStatus: "Unpaid",
        totalAmount: "$350.00",
        paymentMethod: "Bank Transfer",
    },
    {
        invoice: "INV004",
        paymentStatus: "Paid",
        totalAmount: "$450.00",
        paymentMethod: "Credit Card",
    },
    {
        invoice: "INV005",
        paymentStatus: "Paid",
        totalAmount: "$550.00",
        paymentMethod: "PayPal",
    },
    {
        invoice: "INV006",
        paymentStatus: "Pending",
        totalAmount: "$200.00",
        paymentMethod: "Bank Transfer",
    },
    {
        invoice: "INV007",
        paymentStatus: "Unpaid",
        totalAmount: "$300.00",
        paymentMethod: "Credit Card",
    },
]


export default function EvaluationActivityPage() {
    return (
        <main className="bg-white shadow-lg m-8 rounded-xl px-8 py-12 space-y-8">

            {/* Header */}
            <section className="flex flex-col sm:flex-row gap-6 sm:gap-0 items-center justify-between">

                {/* Page Title and back button */}
                <div className="space-x-2 flex font-alexandria">
                    <button>
                        <ArrowLeft className="text-black size-8" />
                    </button>
                    <h1 className="text-5xl">Activity Name</h1>
                </div>

                {/* Question Number */}
                <span className="text-3xl font-inter font-medium text-abyss">Question 1/5</span>

            </section>

            {/* Question */}
            <section className="space-y-2 ps-12">
                <span className="text-abyss text-2xl font-semibold">Question:</span>
                <h2 className=" text-xl text-midnight font-semibold">
                    How well did the course content meet your expectations?
                </h2>
            </section>

            <section className="font-inter px-6">
                <Table>
                    <TableCaption>A list of how the answers were by users.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="text-xl font-semibold text-midnight">Answers</TableHead>
                            <TableHead className="text-right font-semibold text-midnight">Result</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {invoices.map((invoice) => (
                            <TableRow key={invoice.invoice}>
                                <TableCell className=" font-normal text-sm font-inter">{invoice.invoice}</TableCell>
                                <TableCell className="text-right"><span className="bg-abyss py-1 px-6 rounded-lg border-2 text-white font-bold border-sky">10%</span></TableCell>
                            </TableRow>
                        ))}
                    </TableBody>

                </Table>

                <Pagination className=" mt-16">
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious href="#" />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">1</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#" isActive>
                                2
                            </PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">3</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationEllipsis />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationNext href="#" />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </section>


        </main>
    );
}