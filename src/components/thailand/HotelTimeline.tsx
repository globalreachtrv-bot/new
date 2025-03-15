import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot } from '@mui/lab';
import { useContext } from 'react';
import { LanguageContext } from '../../context/LanguageContext';

interface HotelTimelineProps {
  text: any;
}

export const HotelTimeline = ({ text }: HotelTimelineProps) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <Timeline position={isEnglish ? "right" : "left"}>
      {text.timeline.map((item: any, index: number) => (
        <TimelineItem key={index}>
          <TimelineSeparator>
            <TimelineDot color="primary" />
            {index < text.timeline.length - 1 && <TimelineConnector />}
          </TimelineSeparator>
          <TimelineContent className="font-tajawal">
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p>{item.description}</p>
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  );
};
