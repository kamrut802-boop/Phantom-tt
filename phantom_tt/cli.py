import argparse


def main(argv=None):
    parser = argparse.ArgumentParser(prog="phantom-tt", description="Phantom-tt CLI")
    subparsers = parser.add_subparsers(dest="command")

    greet_parser = subparsers.add_parser("greet", help="Say hello")
    greet_parser.add_argument("--name", default="world", help="Name to greet")

    subparsers.add_parser("info", help="Show CLI information")

    args = parser.parse_args(argv)

    if args.command == "greet":
        print(f"Hello, {args.name}!")
        return 0

    if args.command == "info":
        print("Phantom-tt CLI")
        print("A simple command-line interface for Phantom-tt")
        return 0

    parser.print_help()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
