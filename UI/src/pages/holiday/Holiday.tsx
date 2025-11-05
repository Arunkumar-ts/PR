import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import { Button } from "../../components/ui/button";
import interactionPlugin from "@fullcalendar/interaction";
import timeGridPlugin from "@fullcalendar/timegrid";
import "./Holiday.css";
import { Badge } from "@components/ui";
import { PlusIcon } from "@heroicons/react/24/outline";
import { Timeline , TimelineItem } from "@components/ui/Timeline";
import { useHolidayList } from "../../hooks/useHolidayList";
import { Page } from "@components/ui/Page";
import type { TimelineItemChildViewModal } from "../../viewmodel/holiday/timeline-itemchild.viewmodal";
import { useState } from "react";

const Holiday: React.FC = () => {
  const [showAll, setShowAll] = useState<boolean> (false)
  const { events, timelineList } = useHolidayList(showAll);
  return (
    <>
      <Page title="Holiday List">
        <div className="flex items-center justify-between text-center">
          <h1 className="text-2xl font-bold mx-3 mt-5">Holiday's</h1>
        </div>
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Left Card */}
          <div className="lg:w-1/3 w-full mt-2 mb-2 mx-3">
            <div className="bg-white shadow-md rounded-2xl p-4 h-full border border-gray-200">
              <Button
                color="primary"
                variant="soft"
                disabled={true}
                className="mb-4 w-full border border-this-darker/40 dark:border-this-lighter/30"
              >
                <PlusIcon className="h-4 w-4 mr-2" />
                Create New Holiday
              </Button>

              <div className="space-y-2">
                <Badge
                  color="success"
                  className="p-3 w-full standard-holiday text-left text-lg justify-start"
                >
                  Standard Holiday
                </Badge>
                <Badge
                  color="warning"
                  className="p-3 w-full selective-holiday text-left text-lg justify-start"
                >
                  Selective Holiday
                </Badge>
              </div>
              <div className="my-5 h-px bg-gray-300 dark:bg-dark-500"></div>
              <div className="flex items-center justify-between text-center">
                <h5 className="text-lg font-semibold text-gray-700">
                  Upcoming Holiday's:
                </h5>
                <Button
                  color="primary"
                  variant="soft"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="border border-this-darker/40 dark:border-this-lighter/30"
                >
                  {showAll ? "View Less" : "View All"}
                </Button>
              </div>
              <div className="max-w-xl mt-5">
                <div className="h-120 overflow-y-auto pr-2">
                <Timeline lineSpace="0.75rem"  isTimeNeed={true} id="unique-id" content="Header content">
                  {timelineList.map((item: TimelineItemChildViewModal) => (
                    <TimelineItem
                      key={item.id}
                      id={item.id.toString()}
                      content={item.content}
                      title={item.title}
                      subtext={item.subtext}
                      backgroundColor={item.backgroundColor}
                      textColor={item.textColor}
                      color={item.color}
                      variant="outlined"
                      isTimeNeed={false}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">
                          {item.content}
                        </span>
                      
                      </div>
                    </TimelineItem>
                  ))}
                </Timeline>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card */}
          <div className="lg:w-2/3 w-full mt-2 mb-2 mx-3">
            <div className="bg-white shadow-md rounded-2xl p-4 h-full border border-gray-200">
              <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                headerToolbar={{
                  left: "prev,next today",
                  center: "title",
                  right: "dayGridMonth,timeGridWeek",
                }}
                events={events}
              />
            </div>
          </div>
        </div>
      </Page>
    </>
  );
};

export default Holiday;
