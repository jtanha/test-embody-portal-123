"use client"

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
import { useState } from "react";

const invoices = [
    {
        Answer: "Far below expectations",
        paymentStatus: "10",
    },
    {
        Answer: "Somewhat below expectations",
        paymentStatus: "12",
    },
    {
        Answer: "Met expectations",
        paymentStatus: "15",
    },
    {
        Answer: "Somewhat exceeded expectations",
        paymentStatus: "33",
    },
    {
        Answer: "Far exceeded expectations",
        paymentStatus: "30",
    },
]


export default function EvaluationActivityPage() {

    const [numberOfPages, setNumberOfPages] = useState(3)
    const [currentPage, setCurrentPage] = useState(1)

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
                            <TableRow key={invoice.Answer}>
                                <TableCell className=" font-normal text-sm font-inter">{invoice.Answer}</TableCell>
                                <TableCell className="text-right"><span className="bg-abyss py-1 px-6 rounded-lg border-2 text-white font-bold border-sky">{invoice.paymentStatus}%</span></TableCell>
                            </TableRow>
                        ))}
                    </TableBody>

                </Table>

                {/* Pagination */}
                {numberOfPages == 1 ? null :
                    <Pagination className=" mt-16">
                        <PaginationContent>
                            {Array.from({ length: numberOfPages }).map((_, index) => {
                                const pageNumber = index + 1
                                if (currentPage == pageNumber) {
                                    return (
                                        <PaginationItem key={index}>
                                            <PaginationLink href="#" isActive>
                                                {pageNumber}
                                            </PaginationLink>
                                        </PaginationItem>
                                    )
                                } else {
                                    return (

                                        <PaginationItem key={index}>
                                            <PaginationLink href="#">
                                                {pageNumber}
                                            </PaginationLink>
                                        </PaginationItem>
                                    );
                                }
                            })}
                        </PaginationContent>
                    </Pagination>
                }

            </section>


        </main>
    );
}