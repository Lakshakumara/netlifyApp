
export class Helper {
    static fixedHolidays2026: Record<string, string> = {
        '2026-01-15': 'Thai Pongal',
        '2026-02-04': 'National Day',
        '2026-03-06': 'Mahasivarathri Day',
        '2026-04-13': 'Sinhala & Tamil New Year Eve',
        '2026-04-14': 'Sinhala & Tamil New Year',
        '2026-05-01': 'May Day',
        '2026-12-25': 'Christmas Day'
    };

    static getFixedHolidays(year: number): Record<string, string> {
        return {
            [`${year}-01-15`]: 'Thai Pongal',
            [`${year}-02-04`]: 'National Day',
            [`${year}-03-06`]: 'Mahasivarathri Day',
            [`${year}-04-13`]: 'Sinhala & Tamil New Year Eve',
            [`${year}-04-14`]: 'Sinhala & Tamil New Year',
            [`${year}-05-01`]: 'May Day',
            [`${year}-12-25`]: 'Christmas Day'
        };
    }

    /*static getHolidayName(date: Date): string | null {
        return this.fixedHolidays2026[this.toLocalDateKey(date)] ?? null;
    }*/
    static getHolidayName(date: Date): string | null {
        const year = date.getFullYear();
        const holidays = this.generateHolidays(year);
        return holidays[this.toLocalDateKey(date)] ?? null;
    }

    static toLocalDateKey(date: Date): string {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    static generateHolidays(year: number): Record<string, string> {
        return {
            ...this.getFixedHolidays(year),
            ...Helper.generatePoyaDays(year)
        };
    }

    // Known full moon reference: 2000-01-21
    static generatePoyaDays(year: number): Record<string, string> {
        const result: Record<string, string> = {};
        const base = new Date(2000, 0, 21);
        const lunarCycle = 29.530588853; // days

        let current = new Date(base);

        while (current.getFullYear() <= year) {
            if (current.getFullYear() === year) {
                const key = this.toLocalDateKey(current);
                const month = current.toLocaleString('en-US', { month: 'long' });
                result[key] = `${month} Full Moon Poya`;
            }

            current = new Date(
                current.getTime() + lunarCycle * 24 * 60 * 60 * 1000
            );
        }

        return result;
    }


}