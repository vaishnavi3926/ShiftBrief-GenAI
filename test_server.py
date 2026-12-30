import io
import json
import unittest
from unittest.mock import patch
from server import generate


class TestDesk(unittest.TestCase):
    @patch('server.urlopen')
    def test_model(self, post):
        post.return_value = io.BytesIO(b'{"message":{"content":"[Q01] Review pending."}}')
        data = dict(question='Open reviews', rows=[dict(id='Q01', units=120, flags=6)])
        self.assertIn('Q01', generate(data))
        sent = json.loads(post.call_args.args[0].data)
        self.assertEqual(json.loads(sent['messages'][1]['content']), data)

    def test_bad_counts(self):
        with self.assertRaises(ValueError):
            generate(dict(rows=[dict(id='Q01', units=2, flags=3)]))

    def test_empty(self):
        with self.assertRaises(ValueError):
            generate(dict(rows=[]))
