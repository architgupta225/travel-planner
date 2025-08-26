declare module 'react-date-range' {
  export interface DateRange {
    startDate: Date;
    endDate: Date;
    key: string;
  }

  export interface DateRangePickerProps {
    ranges: DateRange[];
    onChange: (ranges: { selection: DateRange }) => void;
    showSelectionPreview?: boolean;
    moveRangeOnFirstSelection?: boolean;
  }

  export const DateRangePicker: React.FC<DateRangePickerProps>;
}
