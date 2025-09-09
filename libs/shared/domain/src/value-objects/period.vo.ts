export class Period {
  constructor(
    public readonly month: number,
    public readonly year: number
  ) {
    if (month < 1 || month > 12) {
      throw new Error('Month must be between 1 and 12');
    }
    if (year < 1900 || year > 2100) {
      throw new Error('Year must be between 1900 and 2100');
    }
  }

  static fromDate(date: Date): Period {
    return new Period(date.getMonth() + 1, date.getFullYear());
  }

  static current(): Period {
    return Period.fromDate(new Date());
  }

  next(): Period {
    if (this.month === 12) {
      return new Period(1, this.year + 1);
    }
    return new Period(this.month + 1, this.year);
  }

  previous(): Period {
    if (this.month === 1) {
      return new Period(12, this.year - 1);
    }
    return new Period(this.month - 1, this.year);
  }

  equals(other: Period): boolean {
    return this.month === other.month && this.year === other.year;
  }

  toString(): string {
    const monthNames = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    return `${monthNames[this.month - 1]} ${this.year}`;
  }

  toISOString(): string {
    return `${this.year}-${this.month.toString().padStart(2, '0')}`;
  }
}
