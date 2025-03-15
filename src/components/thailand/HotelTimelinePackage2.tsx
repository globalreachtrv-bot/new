import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot } from '@mui/lab';
import { useContext } from 'react';
import { LanguageContext } from '../../context/LanguageContext';

interface HotelTimelinePackage2Props {
  text: any;
}

export const HotelTimelinePackage2 = ({ text }: HotelTimelinePackage2Props) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <Timeline position={isEnglish ? 'right' : 'left'}>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot color="primary" />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent className="font-tajawal">
          <h3 className="text-lg font-bold">{text.day1.title}</h3>
          <p>{text.day1.description}</p>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot color="primary" />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent className="font-tajawal">
          <h3 className="text-lg font-bold">{text.day2.title}</h3>
          <p>{text.day2.description}</p>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
          <TimelineDot color="primary" />
        </TimelineSeparator>
        <TimelineContent className="font-tajawal">
          <h3 className="text-lg font-bold">{text.day3.title}</h3>
          <p>{text.day3.description}</p>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  );
};
