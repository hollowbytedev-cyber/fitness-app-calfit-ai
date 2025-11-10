import { ss, useTheme, useThemedStyle } from "@/theme";
import { format, getISODay, isToday, isValid, parseISO } from "date-fns";
import React, { useRef, useState } from "react";
import { Animated, View } from "react-native";
import CalendarStrip from "react-native-calendar-strip";
import { styleProvider } from "./daysCalander.styles";
import moment from "moment";
import { extractDateKey } from "@/utils/dateUtils";

interface DaysCalendarProps {
  selectedDate?: string;
  onDateChange: (dateKey: string) => void;
  animateOnChange?: boolean;
  children?: React.ReactNode;
  containerStyle?: object;
}

const DaysCalendar: React.FC<DaysCalendarProps> = ({
  selectedDate: propSelectedDate,
  onDateChange,
  animateOnChange = true,
  children,
  containerStyle,
}) => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);
  const contentAnim = useRef(new Animated.Value(0)).current;
  console.log(
    "propSelectedDate------>",
    propSelectedDate,
    format(new Date(), "yyyy-MM-dd")
  );
  const [selectedDate, setSelectedDate] = useState(
    propSelectedDate && isValid(parseISO(propSelectedDate))
      ? propSelectedDate
      : format(new Date(), "yyyy-MM-dd")
  );

  const handleDateChange = (dateMoment: any) => {
    const jsDate = new Date(dateMoment.toDate());
    const isoDate = format(jsDate, "yyyy-MM-dd");

    console.log("dateMoment", dateMoment, jsDate, isoDate);
    if (animateOnChange) {
      const currentDate = new Date(selectedDate);
      const newDate = jsDate;

      contentAnim.setValue(0);
      const screenWidth = ss(375);

      Animated.sequence([
        Animated.timing(contentAnim, {
          toValue: currentDate < newDate ? -screenWidth : screenWidth,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(contentAnim, {
          toValue: currentDate < newDate ? screenWidth : -screenWidth,
          duration: 0,
          useNativeDriver: true,
        }),
        Animated.timing(contentAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setSelectedDate(isoDate);
        onDateChange(isoDate);
      });
    } else {
      setSelectedDate(isoDate);
      onDateChange(isoDate);
    }
  };

  const markedDatesFunc = (date: Date) => {
    const mark: any = {};
    const formattedDate = format(date, "yyyy-MM-dd");

    // Line on Saturdays (ISO weekday 6)
    if (isToday(date)) {
      mark.lines = [
        {
          color: theme.pallet.secondaryBackground,
          selectedColor: theme.pallet.white,
        },
      ];
    }

    return mark;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <CalendarStrip
        scrollable
        scrollToOnSetSelectedDate
        style={styles.calendarStrip}
        selectedDate={extractDateKey(selectedDate)}
        onDateSelected={handleDateChange}
        calendarAnimation={{
          type: animateOnChange ? "sequence" : "none",
          duration: 200,
        }}
        markedDates={markedDatesFunc}
        daySelectionAnimation={{
          type: "background",
          duration: 200,
        }}
        highlightDateNumberStyle={styles.highlightDateNumberStyle}
        dateNumberStyle={styles.dateNumberStyle}
        iconContainer={{ flex: 0.01 }}
        iconLeft={() => <></>}
        iconRight={() => <></>}
        showMonth={false}
        shouldAllowFontScaling={false}
      />

      <Animated.View
        style={{
          transform: [{ translateX: contentAnim }],
          width: "100%",
        }}
      >
        {children}
      </Animated.View>
    </View>
  );
};

export default DaysCalendar;
