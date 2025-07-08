export default function ComingSoonSection() {
  return (
    <section className="flex flex-col gap-4.5 rounded-lg bg-white px-10 py-7">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Visits and Enrollments</h2>
        <div className="flex gap-4">
          {/* <div className="flex items-center gap-2">
            <div className="gradient-sea-sky size-4 rounded-sm bg-gradient-to-t" />
            <span className="text-xs font-semibold">
              Overall Course Visit
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="gradient-midnight-abyss size-4 rounded-sm bg-gradient-to-t" />
            <span className="text-xs font-semibold">Overall Course Enrolled</span>
          </div> */}
        </div>
      </div>

      <div className="w-full flex items-center justify-center h-32">
        <h2 className="text-2xl text-stone-300 font-bold">Coming Soon!</h2>
      </div>

      {/* <ChartContainer config={revenueConfig} className="max-h-64">
        <BarChart accessibilityLayer data={revenueData}>
          <ChartTooltip
            content={<ChartTooltipContent hideLabel color="black" />}
          />
          <CartesianGrid
            vertical={false}
            strokeDashoffset={3.27}
            strokeDasharray={7}
            strokeLinecap="round"
          />
          <YAxis tickLine={false} axisLine={false} tickMargin={16} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={5}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <Bar
            z={2}
            dataKey="sale"
            fill="url(#fillSale)"
            radius={[999, 999, 0, 0]}
          />
          <Bar
            dataKey="visit"
            fill="url(#fillVisit)"
            transform="translate(-15)"
            radius={[999, 999, 0, 0]}
          />
          <defs>
            <linearGradient id="fillSale" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-sale)" />
              <stop offset="95%" stopColor="#232323" />
            </linearGradient>
            <linearGradient id="fillVisit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-visit)" />
              <stop offset="95%" stopColor="#3B86A4" />
            </linearGradient>
          </defs>
        </BarChart>
      </ChartContainer> */}
    </section>
  );
} 