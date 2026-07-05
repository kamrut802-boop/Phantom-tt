import io
import unittest
from contextlib import redirect_stdout

from phantom_tt.cli import main


class CLITests(unittest.TestCase):
    def test_greet_command(self):
        output = io.StringIO()
        with redirect_stdout(output):
            exit_code = main(["greet", "--name", "Ada"])

        self.assertEqual(exit_code, 0)
        self.assertEqual(output.getvalue().strip(), "Hello, Ada!")

    def test_info_command(self):
        output = io.StringIO()
        with redirect_stdout(output):
            exit_code = main(["info"])

        self.assertEqual(exit_code, 0)
        self.assertIn("Phantom-tt CLI", output.getvalue())


if __name__ == "__main__":
    unittest.main()
