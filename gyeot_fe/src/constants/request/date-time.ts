interface DateTimeField {
  key: string;
  placeholder: string;
  maxLength: number;
  label: string;
  className: string;
  min: number;
  max?: number;
}
interface DateTimeSection {
  type: "date" | "time" | "dueDate";
  title: string;
}

// 시트에 주입할 DateTimeOption 입력 그룹 설정 (날짜/시간)
/**
 * @constant DATE_TIME_SECTIONS
 * @description 시트에 주입할 DateTimeOption 입력 그룹 설정.
 */
export const DATE_TIME_SECTIONS: DateTimeSection[] = [
  { type: "date", title: "날짜" },
  { type: "time", title: "시간" },
];

// 시트에 주입할 DateTimeOption 입력 그룹 설정 (응답기한)
/**
 * @constant DUE_DATE_SECTIONS
 * @description 시트에 주입할 DateTimeOption 입력 그룹 설정.
 */
export const DUE_DATE_SECTIONS: DateTimeSection[] = [
  { type: "dueDate", title: "응답기한" },
];

// DateTimeOption 컴포넌트 - 날짜 입력칸 설정
/**
 * @constant DATE_CONFIGS
 * @description DateTimeOption 컴포넌트 - 날짜 입력칸 설정.
 */
const DATE_CONFIGS: DateTimeField[] = [
  {
    key: "year",
    placeholder: "2026",
    maxLength: 4,
    label: "년",
    className: "yearInput",
    min: 1,
  },
  {
    key: "month",
    placeholder: "00",
    maxLength: 2,
    label: "월",
    className: "dateTimeInput",
    min: 1,
    max: 12,
  },
  {
    key: "day",
    placeholder: "00",
    maxLength: 2,
    label: "일",
    className: "dateTimeInput",
    min: 1,
    max: 31,
  },
];

// DateTimeOption 컴포넌트 - 시간 입력칸 설정
/**
 * @constant TIME_CONFIGS
 * @description DateTimeOption 컴포넌트 - 시간 입력칸 설정.
 */
const TIME_CONFIGS: DateTimeField[] = [
  {
    key: "hour",
    placeholder: "00",
    maxLength: 2,
    label: "시",
    className: "dateTimeInput",
    min: 0,
    max: 23,
  },
  {
    key: "minute",
    placeholder: "00",
    maxLength: 2,
    label: "분",
    className: "dateTimeInput",
    min: 0,
    max: 59,
  },
];

// DateTimeOption 컴포넌트 - 응답 기한 입력칸 설정
/**
 * @constant DUE_DATE_CONFIGS
 * @description DateTimeOption 컴포넌트 - 응답 기한 입력칸 설정.
 */
const DUE_DATE_CONFIGS: DateTimeField[] = [
  {
    key: "days",
    placeholder: "00",
    maxLength: 2,
    label: "일",
    className: "dateTimeInput",
    min: 0,
  },
  {
    key: "hours",
    placeholder: "00",
    maxLength: 2,
    label: "시간",
    className: "dateTimeInput",
    min: 0,
    max: 23,
  },
  {
    key: "minutes",
    placeholder: "00",
    maxLength: 2,
    label: "분",
    className: "dateTimeInput",
    min: 0,
    max: 59,
  },
];

// DateTimeOption 컴포넌트의 종류별(날짜/시간/응답기한) 입력 필드 설정 (최종 설정 객체)
/**
 * @constant DATE_TIME_OPTION_CONFIGS
 * @description DateTimeOption 컴포넌트의 종류별.
 */
export const DATE_TIME_OPTION_CONFIGS = {
  date: DATE_CONFIGS,
  time: TIME_CONFIGS,
  dueDate: DUE_DATE_CONFIGS,
};

// 날짜/시간 입력 필드의 key 목록 (["year", "month", "day", "hour", "minute"])
/**
 * @constant DATE_TIME_KEYS
 * @description 날짜/시간 입력 필드의 key 목록.
 */
export const DATE_TIME_KEYS = [...DATE_CONFIGS, ...TIME_CONFIGS].map(
  (item) => item.key,
);

// 응답 기한 입력 필드의 key 목록 (["days", "hours", "minutes"])
/**
 * @constant DUE_DATE_KEYS
 * @description 응답 기한 입력 필드의 key 목록.
 */
export const DUE_DATE_KEYS = DUE_DATE_CONFIGS.map((item) => item.key);

// 날짜/시간 입력 필드 최소값 목록
/**
 * @constant DATE_TIME_MIN_LIMITS
 * @description 날짜/시간 입력 필드 최소값 목록.
 */
export const DATE_TIME_MIN_LIMITS = [...DATE_CONFIGS, ...TIME_CONFIGS].reduce<
  Record<string, number | undefined>
>((acc, item) => ({ ...acc, [item.key]: item.min }), {});

// 날짜/시간 입력 필드 최대값 목록
/**
 * @constant DATE_TIME_MAX_LIMITS
 * @description 날짜/시간 입력 필드 최대값 목록.
 */
export const DATE_TIME_MAX_LIMITS = [...DATE_CONFIGS, ...TIME_CONFIGS].reduce<
  Record<string, number | undefined>
>((acc, item) => ({ ...acc, [item.key]: item.max }), {});

// 응답 기한 입력 필드 최소값 목록
/**
 * @constant DUE_DATE_MIN_LIMITS
 * @description 응답 기한 입력 필드 최소값 목록.
 */
export const DUE_DATE_MIN_LIMITS = DUE_DATE_CONFIGS.reduce<
  Record<string, number | undefined>
>((acc, item) => ({ ...acc, [item.key]: item.min }), {});

// 응답 기한 입력 필드 최대값 목록
/**
 * @constant DUE_DATE_MAX_LIMITS
 * @description 응답 기한 입력 필드 최대값 목록.
 */
export const DUE_DATE_MAX_LIMITS = DUE_DATE_CONFIGS.reduce<
  Record<string, number | undefined>
>((acc, item) => ({ ...acc, [item.key]: item.max }), {});

/** ISO 날짜만 있는 문자열을 판별한다. */
/**
 * @constant ISO_DATE_ONLY
 * @description ISO_DATE_ONLY 설정값.
 */
export const ISO_DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
